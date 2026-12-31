"""기존 공고 조기 마감 확인 (매일 아침 업데이트용).
사용: python3 -I tools/check_closed.py <작업폴더> [--apply]
- data.js에서 closedAt이 없고 마감일이 오늘 이후이거나 없는 공고를 출처에서 다시 열어 마감 여부를 확인
- 사람인: 상세에 '마감되었습니다' 또는 title="접수마감" 버튼 / 원티드: API status가 active 아님
  리멤버: API status가 published 아님 / 링커리어: Activity status가 OPEN 아님 / 슈퍼루키: 전체 목록에 없고 상세 404
- 결과는 <작업폴더>/closed.json, --apply면 마감된 공고에 closedAt: 오늘 날짜를 넣는다(deadline은 그대로, 삭제 안 함)
- 잡코리아·캐치·잡플래닛·기업 홈페이지는 셸에서 막혀 확인하지 않는다
"""
import json, re, subprocess, time, os, sys, html, datetime
from concurrent.futures import ThreadPoolExecutor
S = sys.argv[1] if len(sys.argv) > 1 else '.'
os.makedirs(S, exist_ok=True)
REPO = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36"
TODAY = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).strftime('%Y-%m-%d')
js = "import('" + os.path.abspath(os.path.join(REPO, 'data.js')) + "').then(m=>console.log(JSON.stringify(m.SEED_JOBS)))"
JOBS = json.loads(subprocess.run(['node', '--input-type=module', '-e', js], capture_output=True, text=True).stdout)
OPEN = [j for j in JOBS if not j.get('closedAt') and (not j.get('deadline') or j['deadline'] >= TODAY)]
def get(u, code=False):
    for _ in range(2):
        r = subprocess.run(['curl', '-sL', '-m', '30', '-A', UA, '-w', '\n%{http_code}', u], capture_output=True)
        out = r.stdout.decode('utf8', 'ignore')
        if r.returncode == 0 and out:
            body, _, c = out.rpartition('\n')
            return (body, c) if code else body
        time.sleep(2)
    return ('', '000') if code else ''
res = {}
def sr(j):
    m = re.search(r'rec_idx=(\d+)', j['url'])
    if not m: return
    h = get('https://www.saramin.co.kr/zf_user/jobs/view?rec_idx=' + m.group(1))
    time.sleep(0.3)
    if not h: res[j['id']] = ('error', None); return
    closed = '마감되었습니다' in h or 'title="접수마감"' in h
    t = html.unescape(re.sub(r'<[^>]+>', '\n', re.sub(r'<script.*?</script>', '', h, flags=re.S)))
    ls = [l.strip() for l in t.split('\n') if l.strip()]
    dl = None
    for i, l in enumerate(ls):
        if l == '마감일' and i + 1 < len(ls):
            mm = re.match(r'(\d{4})\.(\d{2})\.(\d{2})', ls[i + 1])
            if mm: dl = '-'.join(mm.groups()); break
    res[j['id']] = ('closed' if closed else 'open', dl)
def wd(j):
    m = re.search(r'/wd/(\d+)', j['url'])
    if not m: return
    try: x = json.loads(get('https://www.wanted.co.kr/api/v4/jobs/' + m.group(1)))['job']
    except Exception: res[j['id']] = ('gone?', None); return
    st = x.get('status'); due = x.get('due_time')
    res[j['id']] = ('open' if st == 'active' and not (due and due < TODAY) else 'closed:' + str(st), due)
def rm(j):
    m = re.search(r'/posting/(\d+)', j['url'])
    if not m: return
    try: x = json.loads(get('https://career-api.rememberapp.co.kr/job_postings/' + m.group(1)))['data']
    except Exception: res[j['id']] = ('gone?', None); return
    e = (x.get('ends_at') or '')[:10] or None
    res[j['id']] = ('open' if x.get('status') == 'published' and not (e and e < TODAY) else 'closed:' + str(x.get('status')), e)
def lk(j):
    m = re.search(r'/activity/(\d+)', j['url'])
    if not m: return
    t = get('https://linkareer.com/activity/' + m.group(1))
    mm = re.search(r'<script id="__NEXT_DATA__"[^>]*>(.*?)</script>', t, re.S)
    if not mm: res[j['id']] = ('gone?', None); return
    a = json.loads(mm.group(1))['props']['pageProps'].get('__APOLLO_STATE__', {}).get('Activity:' + m.group(1))
    if not a: res[j['id']] = ('gone?', None); return
    ca = a.get('recruitCloseAt')
    cd = datetime.datetime.fromtimestamp(ca / 1000, datetime.timezone(datetime.timedelta(hours=9))).strftime('%Y-%m-%d') if ca else None
    closed = a.get('status') != 'OPEN' or (a.get('recruitType') == 'NORMAL' and cd and cd < TODAY)
    res[j['id']] = ('closed:' + str(a.get('status')) if closed else 'open', cd)
SU_OPEN = set()
def su_list():
    for p in range(1, 40):
        h = get(f'https://www.superookie.com/jobs?page={p}')
        f = re.findall(r'data-job-card-id="([0-9a-f]{24})"', h)
        if not f: break
        SU_OPEN.update(f); time.sleep(0.3)
def su(j):
    m = re.search(r'/jobs/([0-9a-f]{24})', j['url'])
    if not m: return
    if m.group(1) in SU_OPEN: res[j['id']] = ('open', None); return
    h, c = get('https://www.superookie.com/jobs/' + m.group(1), code=True)
    res[j['id']] = ('closed:404' if c == '404' else 'notlisted', None)
F = {'사람인': sr, '원티드': wd, '리멤버': rm, '링커리어': lk, '슈퍼루키': su}
su_list(); print('su open list', len(SU_OPEN), file=sys.stderr)
todo = [j for j in OPEN if j['platform'] in F]
print('todo', len(todo), file=sys.stderr)
with ThreadPoolExecutor(4) as ex:
    for k, _ in enumerate(ex.map(lambda j: F[j['platform']](j), todo)):
        if k % 200 == 0:
            print(k, file=sys.stderr); json.dump(res, open(S + '/closed.json', 'w'), ensure_ascii=False)
json.dump(res, open(S + '/closed.json', 'w'), ensure_ascii=False)
import collections
print(collections.Counter(v[0].split(':')[0] for v in res.values()), file=sys.stderr)

# --apply: 조기 마감으로 확인된 공고에 closedAt 추가 (deadline은 그대로)
if '--apply' in sys.argv:
    P = os.path.join(REPO, 'data.js'); src = open(P, encoding='utf8').read()
    ids = [k for k, v in res.items() if v[0].startswith('closed')]
    n = 0
    for i in ids:
        m = re.search(r'id: "%s",' % re.escape(i), src)
        if not m: continue
        src = src[:m.end()] + ' closedAt: "%s",' % TODAY + src[m.end():]; n += 1
    open(P, 'w', encoding='utf8').write(src)
    print('closedAt added', n, file=sys.stderr)
