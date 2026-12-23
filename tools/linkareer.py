"""링커리어 공고 수집 도우미 (매일 아침 업데이트용).
사용: python3 -I tools/linkareer.py <작업폴더> [페이지 수=25]
- 인턴·채용 목록을 받아 마케팅·광고·MD·콘텐츠 분야의 진행 중 공고만 고르고
- data.js에 아직 없는 공고의 상세 페이지를 받아 본문 텍스트를 뽑아
- 확인 후 넣지 않기로 한 공고는 tools/linkareer_excluded.txt 에 id를 적어 두면 다음부터 건너뛴다
- <작업폴더>/linkareer.json 에 저장한다. (경력·외국어 필수 여부 판단은 사람이/Claude가 본문을 읽고 한다)
recruitType: NORMAL=마감일 있음(close), ASAP=채용 시 마감, ALWAYS=상시 (ASAP/ALWAYS의 close는 사이트 게시 종료일일 뿐)
text 길이가 200자 미만이면 본문이 이미지인 공고.
"""
import re, json, sys, os, time, html, datetime, subprocess
W = sys.argv[1]; PAGES = int(sys.argv[2]) if len(sys.argv) > 2 else 25
os.makedirs(W, exist_ok=True)
KST = datetime.timezone(datetime.timedelta(hours=9))
MK = {'100002','102000','102001','102002','102003','102004','102005','102007','110005','100009','109003'}
EXCL = set(l.split('#')[0].strip() for l in open(os.path.join(os.path.dirname(__file__), 'linkareer_excluded.txt'), encoding='utf-8') if l.split('#')[0].strip())
DATA = open(os.path.join(os.path.dirname(__file__), '..', 'data.js'), encoding='utf-8').read()

def get(url):
    r = subprocess.run(['curl', '-s', '-m', '20', '-A', 'Mozilla/5.0', url], capture_output=True, text=True)
    return r.stdout

def apollo(t):
    m = re.search(r'<script id="__NEXT_DATA__"[^>]*>(.*?)</script>', t, re.S)
    return json.loads(m.group(1))['props']['pageProps'].get('__APOLLO_STATE__', {}) if m else {}

now = time.time() * 1000
acts = {}
for kind in ('intern', 'recruit'):
    for p in range(1, PAGES + 1):
        st = apollo(get(f'https://linkareer.com/list/{kind}?page={p}'))
        for k, a in st.items():
            if not k.startswith('Activity:') or a.get('__typename') != 'Activity':
                continue
            cats = {c['__ref'].split(':')[1] for c in a.get('categories') or []}
            ca = a.get('recruitCloseAt')
            if not cats & MK or (ca and ca < now) or f'activity/{a["id"]}' in DATA or a['id'] in EXCL:
                continue
            acts[a['id']] = a
        time.sleep(0.3)

out = []
for i, a in acts.items():
    st = apollo(get(f'https://linkareer.com/activity/{i}'))
    act = st.get('Activity:' + i, a)
    txt = ''
    if act.get('detailText'):
        txt = st.get(act['detailText']['__ref'], {}).get('text', '') or ''
    txt = re.sub(r'<br\s*/?>|</p>|</li>|</div>|</h\d>|</tr>', '\n', txt)
    txt = html.unescape(re.sub(r'<[^>]+>', ' ', txt))
    txt = re.sub(r'[ \t\xa0]+', ' ', txt); txt = re.sub(r'\n\s*\n+', '\n', txt).strip()
    addr = ' / '.join(filter(None, [st.get(x['__ref'], {}).get('address', '') for x in act.get('addresses') or []]))
    it = [st.get(x['__ref'], {}).get('name') for x in act.get('distinctInternTypes') or []]
    ca = act.get('recruitCloseAt')
    out.append(dict(id=i, org=act.get('organizationName'), title=act.get('title'), jobTypes=act.get('jobTypes'),
                    internTypes=it, recruitType=act.get('recruitType'),
                    close=datetime.datetime.fromtimestamp(ca / 1000, KST).strftime('%Y-%m-%d') if ca else None,
                    addr=addr, regions=[r.get('name') for r in act.get('regions') or []], text=txt,
                    url=f'https://linkareer.com/activity/{i}'))
    time.sleep(0.3)
json.dump(out, open(os.path.join(W, 'linkareer.json'), 'w'), ensure_ascii=False, indent=1)
print(len(out), 'new linkareer postings ->', os.path.join(W, 'linkareer.json'))
