// 공고 링크 즉시 분석
// 브라우저는 다른 사이트 페이지를 직접 읽을 수 없어서(CORS) 공개 중계 서버를 차례로 시도해 페이지를 받아온 뒤,
// 페이지에 들어 있는 구조화 데이터(JSON-LD JobPosting)·메타 태그·본문 문구에서 공고 정보를 뽑아냅니다.

const PROXIES = [
  (u) => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`,
  (u) => `https://corsproxy.io/?url=${encodeURIComponent(u)}`,
  (u) => `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(u)}`,
];

async function fetchWithTimeout(url, ms = 12000) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), ms);
  try {
    const r = await fetch(url, { signal: ctl.signal });
    if (!r.ok) throw new Error("HTTP " + r.status);
    return await r.text();
  } finally { clearTimeout(t); }
}

export async function fetchPage(url) {
  let lastErr;
  for (const p of PROXIES) {
    try {
      const html = await fetchWithTimeout(p(url));
      if (html && html.length > 500) return html;
    } catch (e) { lastErr = e; }
  }
  throw lastErr || new Error("페이지를 받아오지 못했어요");
}

/* ───── 파싱 도우미 ───── */
const clean = (s = "") => String(s).replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
const pad = (n) => String(n).padStart(2, "0");
const ymd = (y, m, d) => `${y}-${pad(m)}-${pad(d)}`;

function findJobPosting(node) {
  if (!node || typeof node !== "object") return null;
  if (Array.isArray(node)) { for (const n of node) { const r = findJobPosting(n); if (r) return r; } return null; }
  const t = node["@type"];
  if (t === "JobPosting" || (Array.isArray(t) && t.includes("JobPosting"))) return node;
  if (node["@graph"]) return findJobPosting(node["@graph"]);
  return null;
}

function parseDateLoose(s) {
  if (!s) return null;
  const m = String(s).match(/(20\d{2})[.\-/년\s]+(\d{1,2})[.\-/월\s]+(\d{1,2})/);
  return m ? ymd(m[1], m[2], m[3]) : null;
}

function deadlineFromText(text) {
  // "마감일 : 2027-01-01", "접수기간 2026.12.08 ~ 2027.01.08", "~ 01.15(금)" 등
  const pats = [
    /마감(?:일|기한)?\s*[:：]?\s*(20\d{2}[.\-/년\s]+\d{1,2}[.\-/월\s]+\d{1,2})/,
    /~\s*(20\d{2}[.\-/]\s?\d{1,2}[.\-/]\s?\d{1,2})/,
    /Apply by\s*(20\d{2}-\d{2}-\d{2})/i,
    /(20\d{2}[.\-/]\d{1,2}[.\-/]\d{1,2})\s*(?:\([월화수목금토일]\))?\s*(?:까지|마감)/,
  ];
  for (const p of pats) { const m = text.match(p); if (m) { const d = parseDateLoose(m[1]); if (d) return d; } }
  const short = text.match(/~\s*(\d{1,2})[./](\d{1,2})\s*\(/); // ~01.15(금)
  if (short) {
    const now = new Date(); let y = now.getFullYear();
    const mo = +short[1], da = +short[2];
    if (mo < now.getMonth() + 1 - 1) y += 1;
    return ymd(y, mo, da);
  }
  return null;
}

function typeFrom(empType, text) {
  const t = (Array.isArray(empType) ? empType.join(" ") : empType || "").toUpperCase();
  const isIntern = /INTERN/.test(t) || /인턴/.test(text);
  if (isIntern) {
    if (/체험형/.test(text)) return "체험형 인턴";
    if (/(전환형|채용연계|채용전환|채용형|정규직\s*전환|전환\s*가능)/.test(text)) return "전환형 인턴";
    return "인턴";
  }
  if (/CONTRACT|TEMPORARY/.test(t) || /계약직/.test(text)) return "계약직";
  if (/PART_TIME/.test(t) || /아르바이트/.test(text)) return "아르바이트";
  if (/FULL_TIME/.test(t) || /정규직/.test(text)) return "정규직";
  return "";
}

const BEAUTY_RE = /(화장품|뷰티|코스메틱|cosmetic|beauty|스킨케어|skin\s?care|메이크업|색조|더마|올리브영|향수|퍼퓸|네일|헤어케어|바디케어)/i;
const LANG_RE = /(TOEIC|토익|OPIc|오픽|TOEFL|JLPT|HSK|비즈니스\s*(?:레벨\s*)?(?:영어|일본어|중국어)|(?:영어|일본어|중국어|외국어)\s*(?:능통|원어민|회화\s*가능자|커뮤니케이션\s*가능))/;

function platformName(host) {
  const map = [["saramin", "사람인"], ["jobkorea", "잡코리아"], ["jobplanet", "잡플래닛"], ["remember", "리멤버"], ["wanted", "원티드"], ["linkareer", "링커리어"], ["catch.co.kr", "캐치"], ["superookie", "슈퍼루키"]];
  const hit = map.find(([k]) => host.includes(k));
  return hit ? hit[1] : "기업 홈페이지";
}

/** HTML에서 공고 정보 추출 (테스트를 위해 따로 내보냄) */
export function parseJobHtml(html, url) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const meta = (sel) => doc.querySelector(sel)?.getAttribute("content")?.trim() || "";
  let host = ""; try { host = new URL(url).hostname; } catch {}

  // 1) JSON-LD JobPosting
  let jp = null;
  for (const sc of doc.querySelectorAll('script[type="application/ld+json"]')) {
    try { jp = findJobPosting(JSON.parse(sc.textContent)); if (jp) break; } catch {}
  }
  const ogTitle = meta('meta[property="og:title"]') || doc.title || "";
  const ogDesc = meta('meta[property="og:description"]') || meta('meta[name="description"]');
  const bodyText = clean(doc.body ? doc.body.innerText || doc.body.textContent : "").slice(0, 20000);
  const allText = [ogTitle, ogDesc, jp ? clean(jp.description) : "", bodyText].join(" \n ");

  let title = jp?.title ? clean(jp.title) : "";
  let company = jp?.hiringOrganization?.name ? clean(jp.hiringOrganization.name) : "";

  // 2) 사이트별 제목 패턴
  if (!title || !company) {
    let m;
    if ((m = ogTitle.match(/^(.+?)\s*채용\s*[-|]\s*(.+?)(?:\s*[-|]\s*(?:잡코리아|JOBKOREA).*)?$/))) { company ||= m[1]; title ||= m[2]; }           // 잡코리아: "회사 채용 - 제목"
    else if ((m = ogTitle.match(/^\[(.+?)\]\s*(.+?)(?:\(D-\d+\))?\s*[-|]\s*사람인/))) { company ||= m[1]; title ||= m[2]; }                     // 사람인: "[회사] 제목(D-23) - 사람인"
    else if ((m = ogTitle.match(/^\[(.+?)\]\s*(.+?)\s*채용\s*공고/))) { company ||= m[1]; title ||= m[2]; }                                       // 원티드: "[회사] 제목 채용 공고"
    else if ((m = ogTitle.match(/^(.+?)\s*[|·\-–—]\s*(.+)$/))) { title ||= m[1]; }
  }
  if (!company && /saramin/.test(host)) { const m = ogDesc.match(/^([^,]+),/); if (m) company = m[1]; }
  title = (title || ogTitle).replace(/\s*[-|]\s*(사람인|잡코리아|원티드|링커리어|리멤버|캐치|슈퍼루키|freehire).*$/i, "").replace(/\(D-\d+\)/, "").trim();

  // 3) 마감일
  let deadline = jp?.validThrough ? parseDateLoose(jp.validThrough) : null;
  if (!deadline) deadline = deadlineFromText(allText);
  const always = !deadline && /(상시\s*채용|상시\s*모집|채용\s*시\s*마감)/.test(allText);

  // 4) 고용형태·기간
  const type = typeFrom(jp?.employmentType, allText);
  const cm = allText.match(/(?:인턴|계약|근무)\s*(?:기간|형태)?\s*[:：]?\s*(?:약\s*)?(\d{1,2})\s*개월/);
  const contract = cm && /인턴|계약/.test(type) ? `${cm[1]}개월` : null;
  const sm = allText.match(/(?:입사\s*(?:예정)?일|근무\s*(?:시작|기간)|입과\s*예정일)\s*[:：]?\s*(20\d{2}[.\-/년\s]+\d{1,2}[.\-/월\s]+\d{1,2}[^\n,]{0,25})/);
  const start = sm ? clean(sm[1]).slice(0, 30) : null;

  // 5) 경력
  let career = "";
  const exp = jp?.experienceRequirements;
  if (typeof exp === "string") career = clean(exp);
  else if (Array.isArray(exp)) career = exp.map(clean).join("·");
  if (!career) {
    const em = allText.match(/(신입\s*[·/,]\s*경력[^\s,]*|경력\s*무관|신입\s*(?:가능|지원\s*가능)?|경력\s*\d+\s*년\s*(?:이상|↑)?)/);
    if (em) career = em[1].replace(/\s+/g, " ").trim();
  }

  // 6) 근무지
  let location = "";
  const addr = Array.isArray(jp?.jobLocation) ? jp.jobLocation[0]?.address : jp?.jobLocation?.address;
  if (addr) location = clean([addr.addressRegion, addr.addressLocality].filter(Boolean).join(" ") || addr.streetAddress || "");
  if (!location) { const lm = allText.match(/(서울|경기|인천|부산|대구|대전|광주|울산|세종)\s*[가-힣]+[구시군]/); if (lm) location = lm[0]; }

  const notes = [];
  if (LANG_RE.test(allText)) notes.push("⚠ 어학 관련 문구가 있어요 — 필수인지 원문 확인");
  if (/경력\s*([2-9]|\d{2})\s*년\s*(이상|↑)/.test(career)) notes.push("⚠ 경력 요건이 있어요");

  const verify = [];
  if (!deadline && !always) verify.push("마감일");
  if (!type) verify.push("고용형태");

  return {
    ok: !!(title && title.length > 1),
    title: title.slice(0, 120), company: company.slice(0, 60), deadline, type, contract, start, career, location,
    platform: platformName(host),
    isBeauty: BEAUTY_RE.test([company, title, jp ? clean(jp.description).slice(0, 2000) : "", ogDesc].join(" ")),
    note: notes.join(" "), verify,
  };
}

export async function analyzeLink(url) {
  const html = await fetchPage(url);
  return parseJobHtml(html, url);
}
