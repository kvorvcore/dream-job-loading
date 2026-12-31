// 공고 목록은 매일 바뀌므로 브라우저에 저장된 옛 파일을 쓰지 않도록 항상 새로 받아옴
const { SEED_JOBS, UPDATED_AT } = await import(`./data.js?t=${Date.now()}`);
const { analyzeLink } = await import(`./analyze.js?v=20261218f`);
import { firebaseConfig, OWNER_EMAIL } from "./firebase-config.js";

/* ───────────── 상수 ───────────── */
const BOARDS = {
  beauty: { label: "뷰티", icon: "sparkle" },
  marketing: { label: "마케팅 · 광고", icon: "megaphone" },
};
const SMART = {
  fresh: { label: "새로 뜬 공고", icon: "bell" },
  soon: { label: "7일 이내 마감", icon: "clock" },
  interest: { label: "관심", icon: "star" },
  plan: { label: "지원 예정", icon: "pencil" },
  applied: { label: "지원 완료", icon: "check" },
  check: { label: "확인 필요", icon: "question" },
  past: { label: "지난 공고", icon: "archive" },
  excluded: { label: "제외한 공고", icon: "ban" },
};
const STATUS = [
  { v: "", label: "검토 전", color: "var(--gray)" },
  { v: "interest", label: "관심", color: "var(--yellow)" },
  { v: "plan", label: "지원 예정", color: "var(--blue)" },
  { v: "applied", label: "지원 완료", color: "var(--green)" },
  { v: "pass", label: "제외", color: "#c7c7cc" },
];
const PLATFORMS = [
  { v: "사람인", color: "#f4a9a8" },
  { v: "잡코리아", color: "#a9c5f3" },
  { v: "잡플래닛", color: "#a8dcb6" },
  { v: "리멤버", color: "#cfb8ec" },
  { v: "원티드", color: "#9edbd6" },
  { v: "링커리어", color: "#b7b6ef" },
  { v: "캐치", color: "#f6b8cc" },
  { v: "슈퍼루키", color: "#f3dc9b" },
  { v: "기업 홈페이지", color: "#f7c9a3" },
  { v: "기타", color: "#cfcfd6" },
];
const TYPES = ["정규직", "계약직", "전환형 인턴", "체험형 인턴", "인턴", "아르바이트"];
const TYPE_STYLE = {
  "정규직": "background:#e8effc;color:#4a6aa8",
  "계약직": "background:#f1ecfb;color:#7a62a8",
  "전환형 인턴": "background:#e7f5ec;color:#4c8a62",
  "체험형 인턴": "background:#fcf1e2;color:#a3784a",
  "인턴": "background:#e7f5ec;color:#4c8a62",
  "아르바이트": "background:#efedf3;color:#77718a",
};
const PLATFORM_HOSTS = [
  ["saramin", "사람인"], ["jobkorea", "잡코리아"], ["jobplanet", "잡플래닛"], ["rememberapp", "리멤버"], ["remember", "리멤버"],
  ["wanted", "원티드"], ["linkareer", "링커리어"], ["catch.co.kr", "캐치"], ["superookie", "슈퍼루키"],
];
function detectPlatform(url) {
  let host = ""; try { host = new URL(url).hostname; } catch { return "기타"; }
  const hit = PLATFORM_HOSTS.find(([k]) => host.includes(k));
  return hit ? hit[1] : "기업 홈페이지";
}
const pendingPill = (j) => j.pending ? `<span class="ppill" title="다음 날 아침 자동 업데이트 때 공고 내용이 채워져요">분석 대기</span>` : "";
const needsCheck = (j) => Array.isArray(j.verify) && j.verify.length > 0;
const checkPill = (j) => needsCheck(j) && !j.pending ? `<span class="cpill" title="원문 확인 필요: ${esc(j.verify.join(", "))}">확인 필요</span>` : "";
const typePill = (t) => t ? `<span class="tpill" style="${TYPE_STYLE[t] || "background:#eef0f4;color:#5b5b60"}">${esc(t)}</span>` : "";
const periodText = (j) => [j.contract ? `계약 ${j.contract}` : "", j.start ? `근무 ${j.start}` : ""].filter(Boolean).join(" · ");
const platformColor = (p) => (PLATFORMS.find((x) => x.v === p) || PLATFORMS[PLATFORMS.length - 1]).color;
const statusOf = (v) => STATUS.find((s) => s.v === (v || "")) || STATUS[0];

const ICONS = {
  sparkle: '<path d="M8 1.5 9.4 6.6 14.5 8 9.4 9.4 8 14.5 6.6 9.4 1.5 8 6.6 6.6Z" fill="currentColor"/>',
  megaphone: '<path d="M2 6.2v3.6h2.2L10.5 13V3L4.2 6.2Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M12.4 5.6a3.4 3.4 0 0 1 0 4.8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="m4.6 10 1 3.6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
  clock: '<circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M8 4.6V8l2.4 1.6" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
  star: '<path d="m8 2 1.8 3.8 4.1.5-3 2.9.8 4.1L8 11.3 4.3 13.3l.8-4.1-3-2.9 4.1-.5Z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>',
  pencil: '<path d="m10.8 2.6 2.6 2.6-7.6 7.6-3.2.6.6-3.2Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>',
  check: '<circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="m5.2 8.2 2 2 3.6-4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
  archive: '<rect x="2" y="3" width="12" height="3" rx=".8" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M3 6v6.4c0 .4.3.6.6.6h8.8c.3 0 .6-.2.6-.6V6M6.5 8.6h3" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>',
  question: '<circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M6.3 6.3a1.8 1.8 0 1 1 2.5 1.6c-.5.2-.8.6-.8 1.1v.4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><circle cx="8" cy="11.4" r=".8" fill="currentColor"/>',
  bell: '<path d="M4 11V7.5a4 4 0 0 1 8 0V11l1.2 1.5H2.8Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M6.6 14h2.8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
  home: '<path d="M2.5 7.5 8 3l5.5 4.5M4 6.5V13h8V6.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>',
  ext: '<path d="M6 3H3v10h10v-3M9 3h4v4M13 3 7 9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
  search: '<circle cx="7" cy="7" r="4.4" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="m10.4 10.4 3.2 3.2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  close: '<path d="m4 4 8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  chev: '<path d="m6 4 4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
  ban: '<circle cx="8" cy="8" r="5.8" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M3.9 12.1 12.1 3.9" stroke="currentColor" stroke-width="1.4"/>',
};
const icon = (name, extra = "") => `<svg viewBox="0 0 16 16" ${extra}>${ICONS[name]}</svg>`;

function folderSVG(id = "f") {
  return `<svg viewBox="0 0 88 70" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9c6ef"/><stop offset="1" stop-color="#93b3e6"/></linearGradient>
      <linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe0f7"/><stop offset="1" stop-color="#b4cdf2"/></linearGradient>
    </defs>
    <path d="M6 8a5 5 0 0 1 5-5h20.5a5 5 0 0 1 3.8 1.8L39 9h38a5 5 0 0 1 5 5v44a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5Z" fill="url(#${id}b)"/>
    <rect x="6" y="16" width="76" height="49" rx="5" fill="url(#${id}f)"/>
    <rect x="6" y="16" width="76" height="1.6" rx=".8" fill="#ffffff" opacity=".55"/>
  </svg>`;
}

/* ───────────── 날짜 (한국 시간 기준) ───────────── */
function todayKST() {
  const s = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  return new Date(s + "T00:00:00");
}
function daysLeft(deadline) {
  if (!deadline) return null;
  const d = new Date(deadline + "T00:00:00");
  return Math.round((d - todayKST()) / 86400000);
}
function ddayInfo(deadline) {
  const n = daysLeft(deadline);
  if (n === null) return { text: "상시", cls: "always" };
  if (n < 0) return { text: "마감", cls: "over" };
  if (n === 0) return { text: "D-DAY", cls: "urgent" };
  if (n <= 3) return { text: `D-${n}`, cls: "urgent" };
  if (n <= 7) return { text: `D-${n}`, cls: "soon" };
  return { text: `D-${n}`, cls: "ok" };
}
const WEEK = ["일", "월", "화", "수", "목", "금", "토"];
function fmtDate(deadline) {
  if (!deadline) return "채용 시 마감";
  const d = new Date(deadline + "T00:00:00");
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")} (${WEEK[d.getDay()]})`;
}
const isFresh = (j) => { if (!j.foundAt) return false; const n = Math.round((todayKST() - new Date(j.foundAt + "T00:00:00")) / 86400000); return n >= 0 && n <= 2; };
const deadlineUnknown = (j) => !j.deadline && (j.pending || (needsCheck(j) && j.verify.some((v) => v.includes("마감") || v.includes("모집 여부"))));
const ddayOf = (j) => j.closedAt ? { text: "마감", cls: "over" } : deadlineUnknown(j) ? { text: "미확인", cls: "always" } : ddayInfo(j.deadline);
const dateOf = (j) => j.closedAt ? `${j.deadline ? fmtDate(j.deadline) : "채용 시 마감"} · 조기 마감` : deadlineUnknown(j) ? "마감일 미확인" : fmtDate(j.deadline);
const isPast = (j) => { if (j.closedAt) return true; const n = daysLeft(j.deadline); return n !== null && n < 0; }; // closedAt: 마감일 전에 조기 마감된 것을 확인한 날

const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const safeUrl = (u) => (/^https?:\/\//i.test(u || "") ? u : "#");

/* ───────────── 저장소 ───────────── */
const LS_KEY = "jobdash.v1";
const USER_FIELDS = ["status", "memo"];
const KEEP_STATUSES = ["plan", "applied"]; // 기준에서 빠져도 지원 예정·완료 공고는 남겨 둠

/** 기존 목록과 최신 공고 데이터를 합쳐서 변경 사항을 돌려줌 */
function diffWithSeed(existing, hiddenIds = new Set()) {
  const seedIds = new Set(SEED_JOBS.map((s) => s.id));
  const byId = new Map(existing.map((j) => [j.id, j]));
  const upserts = [], removes = [];
  for (const s of SEED_JOBS) {
    if (hiddenIds.has(s.id) || (s.replaces && hiddenIds.has(s.replaces))) continue;
    if (s.replaces && byId.has(s.replaces) && !byId.has(s.id)) {
      const old = byId.get(s.replaces);
      upserts.push({ ...s, seeded: true, pending: false, status: old.status || "", memo: old.memo || "", addedAt: old.addedAt || Date.now() });
      removes.push(s.replaces); continue;
    }
    const cur = byId.get(s.id);
    if (!cur) { upserts.push({ ...s, seeded: true, status: "", memo: "", addedAt: Date.now() }); continue; }
    const changed = Object.keys(s).some((k) => JSON.stringify(s[k]) !== JSON.stringify(cur[k]));
    if (changed || !cur.seeded) upserts.push({ ...cur, ...s, seeded: true, ...Object.fromEntries(USER_FIELDS.map((k) => [k, cur[k] ?? ""])) });
  }
  for (const j of existing) {
    if ((j.seeded || /^[bm]-/.test(j.id)) && !seedIds.has(j.id) && !KEEP_STATUSES.includes(j.status)) removes.push(j.id);
  }
  return { upserts, removes };
}

/** Firestore 내용 + 최신 data.js를 화면에서 바로 합쳐 보여줌 (로그인 없이도 새 공고가 보이게) */
function mergeView(all) {
  const hidden = new Set(all.filter((j) => j.hidden).map((j) => j.id));
  const byId = new Map(all.map((j) => [j.id, j]));
  const seedIds = new Set(SEED_JOBS.map((s) => s.id));
  const replaced = new Set(SEED_JOBS.map((s) => s.replaces).filter(Boolean)); // 링크로 추가 → 분석 완료된 공고
  const out = [];
  for (const s of SEED_JOBS) {
    if (hidden.has(s.id) || (s.replaces && hidden.has(s.replaces))) continue;
    const cur = byId.get(s.id) || (s.replaces ? byId.get(s.replaces) : undefined);
    out.push({ ...(cur || {}), ...s, pending: false, seeded: true, status: cur?.status || "", memo: cur?.memo || "", addedAt: cur?.addedAt || 0 });
  }
  for (const j of all) {
    if (j.hidden || seedIds.has(j.id) || replaced.has(j.id)) continue;
    const wasSeed = j.seeded || /^[bm]-/.test(j.id);
    if (wasSeed && !KEEP_STATUSES.includes(j.status)) continue; // 기준에서 빠진 공고
    if (!j.title && !j.pending) continue;
    out.push(j);
  }
  return out;
}

class LocalStore {
  constructor() { this.mode = "local"; this.canEdit = true; this.cbs = []; }
  async init() {
    let data = null;
    try { data = JSON.parse(localStorage.getItem(LS_KEY) || "null"); } catch {}
    try { this.hidden = new Set(JSON.parse(localStorage.getItem(LS_KEY + ".hidden") || "[]")); } catch { this.hidden = new Set(); }
    this.jobs = Array.isArray(data) ? data : [];
    await this.mergeSeed();
  }
  _save() { try { localStorage.setItem(LS_KEY, JSON.stringify(this.jobs)); } catch {} this.cbs.forEach((cb) => cb(this.jobs)); }
  subscribe(cb) { this.cbs.push(cb); cb(this.jobs); }
  async upsert(job) {
    const i = this.jobs.findIndex((j) => j.id === job.id);
    if (i >= 0) this.jobs[i] = { ...this.jobs[i], ...job }; else this.jobs.push(job);
    this._save();
  }
  async remove(id) {
    const j = this.jobs.find((x) => x.id === id);
    if (j?.seeded) { this.hidden.add(id); try { localStorage.setItem(LS_KEY + ".hidden", JSON.stringify([...this.hidden])); } catch {} }
    this.jobs = this.jobs.filter((x) => x.id !== id); this._save();
  }
  async mergeSeed() {
    const { upserts, removes } = diffWithSeed(this.jobs, this.hidden);
    const added = upserts.filter((u) => !this.jobs.some((j) => j.id === u.id)).length;
    this.jobs = this.jobs.filter((j) => !removes.includes(j.id));
    for (const u of upserts) { const i = this.jobs.findIndex((j) => j.id === u.id); if (i >= 0) this.jobs[i] = u; else this.jobs.push(u); }
    this._save(); return { added, updated: upserts.length - added, removed: removes.length };
  }
}

class FireStore {
  constructor() { this.mode = "firebase"; this.canEdit = false; this.user = null; this.cbs = []; this.jobs = mergeView([]); /* Firestore 응답 전에도 최신 공고를 바로 보여줌 */ }
  async init() {
    const V = "10.12.2";
    const appM = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`);
    const fsM = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`);
    const auM = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`);
    this.fs = fsM; this.au = auM;
    const app = appM.initializeApp(firebaseConfig);
    this.db = fsM.getFirestore(app);
    this.auth = auM.getAuth(app);
    this.col = fsM.collection(this.db, "jobs");

    auM.onAuthStateChanged(this.auth, async (u) => {
      this.user = u;
      this.canEdit = !!u && u.email === OWNER_EMAIL;
      this.cbs.forEach((cb) => cb(this.jobs));
      this._maybeSync();
    });
    fsM.onSnapshot(this.col, (snap) => {
      this.all = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      this.jobs = mergeView(this.all);
      this.loaded = true;
      this._maybeSync();
      this.cbs.forEach((cb) => cb(this.jobs));
    }, (err) => { console.error(err); toast("Firestore 연결 오류 — 콘솔을 확인하세요"); });
  }
  async _maybeSync() {
    if (!this.canEdit || !this.loaded || this.synced) return;
    this.synced = true;
    const r = await this.mergeSeed();
    if (r.added || r.removed) toast(`새 공고 ${r.added}건 추가 · ${r.removed}건 정리`);
  }
  subscribe(cb) { this.cbs.push(cb); cb(this.jobs); }
  async upsert(job) {
    const base = this.jobs.find((j) => j.id === job.id) || {};
    const { id, ...rest } = { ...base, ...job };
    await this.fs.setDoc(this.fs.doc(this.db, "jobs", id), rest, { merge: true });
  }
  async remove(id) {
    const j = (this.all || []).find((x) => x.id === id);
    if (j?.seeded) await this.fs.setDoc(this.fs.doc(this.db, "jobs", id), { hidden: true }, { merge: true });
    else await this.fs.deleteDoc(this.fs.doc(this.db, "jobs", id));
  }
  async mergeSeed() {
    const all = this.all || [];
    const hidden = new Set(all.filter((j) => j.hidden).map((j) => j.id));
    const { upserts, removes } = diffWithSeed(all.filter((j) => !j.hidden), hidden);
    const added = upserts.filter((u) => !all.some((j) => j.id === u.id)).length;
    const b = this.fs.writeBatch(this.db);
    upserts.forEach(({ id, ...rest }) => b.set(this.fs.doc(this.db, "jobs", id), rest, { merge: true }));
    removes.forEach((id) => b.delete(this.fs.doc(this.db, "jobs", id)));
    if (upserts.length || removes.length) await b.commit();
    return { added, updated: upserts.length - added, removed: removes.length };
  }
  async login() { await this.au.signInWithPopup(this.auth, new this.au.GoogleAuthProvider()); }
  async logout() { await this.au.signOut(this.auth); }
}

/* ───────────── 상태 ───────────── */
const state = {
  jobs: [],
  checked: new Set(), // 여러 개 선택(체크박스)
  loc: { type: "board", key: "beauty" },
  history: [], future: [],
  view: localStorage.getItem("jobdash.view") || "list",
  sort: "deadline",
  q: "",
  sel: null,
  editing: null,
};
let store;

/* ───────────── 필터 & 정렬 ───────────── */
function inLocation(j, loc) {
  const excluded = (j.status || "") === "pass";
  if (loc.type === "smart" && loc.key === "excluded") return excluded;
  if (excluded) return false; // 제외한 공고는 다른 목록에서 숨김
  const applied = (j.status || "") === "applied";
  if (loc.type === "smart" && loc.key === "applied") return applied;
  if (applied) return false; // 지원 완료 공고는 '지원 완료' 메뉴에서만 보임
  if (loc.type === "board") return (j.board === loc.key || (j.pending && (!j.board || j.board === "auto"))) && !isPast(j);
  if (loc.type === "platform") {
    const p = PLATFORMS.some((x) => x.v === j.platform) ? j.platform : "기타";
    return p === loc.key && !isPast(j);
  }
  if (loc.type === "smart") {
    if (loc.key === "past") return isPast(j);
    if (isPast(j)) return false;
    if (loc.key === "fresh") return isFresh(j);
    if (loc.key === "check") return needsCheck(j) || !!j.pending;
    if (loc.key === "soon") { const n = daysLeft(j.deadline); return n !== null && n <= 7; }
    return (j.status || "") === loc.key;
  }
  return true;
}
const coKey = (c = "") => c.replace(/㈜|\(주\)|（주）|주식회사|유한회사|\(유\)/g, "").trim();
function sortJobs(list) {
  const BIG = 1e9;
  const key = (j) => (j.deadline ? new Date(j.deadline).getTime() : BIG * 1e4);
  const arr = [...list];
  switch (state.sort) {
    case "deadline": arr.sort((a, b) => key(a) - key(b) || a.company.localeCompare(b.company, "ko")); break;
    case "deadline-desc": arr.sort((a, b) => {
      const ka = a.deadline ? key(a) : -1, kb = b.deadline ? key(b) : -1; return kb - ka; }); break;
    case "company": arr.sort((a, b) => coKey(a.company).localeCompare(coKey(b.company), "ko") || key(a) - key(b)); break;
    case "company-desc": arr.sort((a, b) => coKey(b.company).localeCompare(coKey(a.company), "ko") || key(a) - key(b)); break;
    case "title": arr.sort((a, b) => a.title.localeCompare(b.title, "ko")); break;
    case "title-desc": arr.sort((a, b) => b.title.localeCompare(a.title, "ko")); break;
    case "added": arr.sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0)); break;
  }
  return arr;
}
function visibleJobs() {
  const q = state.q.trim().toLowerCase();
  let list = state.jobs.filter((j) => inLocation(j, state.loc));
  if (q) list = list.filter((j) => [j.company, j.title, j.role, j.location, j.platform, j.type, j.memo, j.note, ...(j.verify || [])].join(" ").toLowerCase().includes(q));
  return sortJobs(list);
}
const locLabel = (loc) =>
  loc.type === "board" ? BOARDS[loc.key].label : loc.type === "smart" ? SMART[loc.key].label : `태그: ${loc.key}`;

/* ───────────── 렌더 ───────────── */
const $ = (id) => document.getElementById(id);

function renderSidebar() {
  const count = (loc) => state.jobs.filter((j) => inLocation(j, loc)).length;
  const item = (loc, inner) => {
    const active = state.loc.type === loc.type && state.loc.key === loc.key;
    return `<button class="side-item ${active ? "active" : ""}" data-type="${loc.type}" data-key="${esc(loc.key)}">${inner}<span class="cnt">${count(loc)}</span></button>`;
  };
  let h = `<div class="traffic"><span></span><span></span><span></span></div>`;
  const collapsed = (() => { try { return JSON.parse(localStorage.getItem("jobdash.collapsed") || "{}"); } catch { return {}; } })();
  const section = (key, title, body) => {
    const c = !!collapsed[key];
    return `<button class="side-h ${c ? "collapsed" : ""}" data-sec="${key}"><span class="caret">${icon("chev")}</span>${title}</button><div class="side-sec ${c ? "hide" : ""}" data-for="${key}">${body}</div>`;
  };
  let g = "";
  for (const [k, b] of Object.entries(BOARDS)) g += item({ type: "board", key: k }, `${icon(b.icon)}<span>${b.label}</span>`);
  h += section("boards", "채용 보드", g);
  g = "";
  for (const [k, s] of Object.entries(SMART)) g += item({ type: "smart", key: k }, `${icon(s.icon)}<span>${s.label}</span>`);
  h += section("smart", "스마트 폴더", g);
  g = "";
  for (const p of PLATFORMS) g += item({ type: "platform", key: p.v }, `<span class="dot" style="background:${p.color}"></span><span>${p.v}</span>`);
  h += section("platforms", "출처 태그", g);

  let foot = "";
  if (store.mode === "local") {
    foot = `이 브라우저에만 저장 중<br><button id="mergeBtn">지금 동기화</button>`;
  } else if (store.user) {
    foot = `${esc(store.user.email)}${store.canEdit ? "" : "<br>편집 권한 없음"}<br><button id="logoutBtn">로그아웃</button>${store.canEdit ? ` · <button id="mergeBtn">지금 동기화</button>` : ""}`;
  } else {
    foot = `보기 전용<br><button id="loginBtn">Google로 로그인해 편집</button>`;
  }
  h += `<div class="side-foot">${foot}<br>공고 업데이트 ${UPDATED_AT.replace(/-/g, ".")} · 매일 오전 10시</div>`;
  $("sidebar").innerHTML = h;
}

function linkButtons(j, big = false) {
  const primary = `<a class="lbtn primary" href="${esc(safeUrl(j.url))}" target="_blank" rel="noopener" title="${esc(j.url)}">공고 열기 ${icon("ext")}</a>`;
  const search = j.searchUrl ? (big
    ? `<a class="lbtn" href="${esc(safeUrl(j.searchUrl))}" target="_blank" rel="noopener">채용 사이트에서 검색 ${icon("search")}</a>`
    : `<a class="lbtn icon-only" href="${esc(safeUrl(j.searchUrl))}" target="_blank" rel="noopener" title="채용 사이트에서 검색">${icon("search")}</a>`) : "";
  return primary + search;
}

const COLS = [
  { key: "name", label: "이름", sort: "title", w: "34%" },
  { key: "co", label: "회사", sort: "company", cls: "col-co", w: "12%" },
  { key: "deadline", label: "서류 마감", sort: "deadline", w: "13%" },
  { key: "dday", label: "남은 기간", w: "8%" },
  { key: "period", label: "계약·근무 기간", cls: "col-period", w: "11%" },
  { key: "src", label: "출처", cls: "col-src", w: "9%" },
  { key: "status", label: "상태", cls: "col-status", w: "8%" },
  { key: "links", label: "링크", w: "128px" },
];
const COLW_KEY = "jobdash.colwidths";
function loadColWidths() { try { return JSON.parse(localStorage.getItem(COLW_KEY) || "null"); } catch { return null; } }
function saveColWidths(w) { try { w ? localStorage.setItem(COLW_KEY, JSON.stringify(w)) : localStorage.removeItem(COLW_KEY); } catch {} }

function renderList(list) {
  const cw = loadColWidths(); // { key: px } — 사용자가 드래그로 정한 너비
  const sortedMark = (c) => (c.sort && (state.sort === c.sort || state.sort === c.sort + "-desc")) ? "sorted" : "";
  const arrow = (c) => !c.sort ? "" : state.sort === c.sort + "-desc" ? " ▾" : state.sort === c.sort ? " ▴" : "";
  const allOn = list.length > 0 && list.every((j) => state.checked.has(j.id));
  const someOn = !allOn && list.some((j) => state.checked.has(j.id));
  const ths = COLS.map((c, i) => `<th class="${c.cls || ""} ${sortedMark(c)}" data-col="${c.key}" ${c.sort ? `data-sort="${c.sort}"` : ""} style="width:${cw && cw[c.key] ? cw[c.key] + "px" : c.w}">${i === 0 ? `<input type="checkbox" class="chk allchk" title="전체 선택" ${allOn ? "checked" : ""} ${someOn ? 'data-some="1"' : ""}>` : ""}${c.label}${arrow(c)}${i < COLS.length - 1 ? '<span class="col-resizer" title="드래그해서 너비 조절 · 더블클릭하면 원래대로"></span>' : ""}</th>`).join("");
  const tableW = cw ? `style="width:${Object.values(cw).reduce((a, b) => a + b, 0)}px;min-width:100%"` : "";
  let h = `<table class="list" ${tableW}><thead><tr>${ths}</tr></thead><tbody>`;
  list.forEach((j, i) => {
    const d = ddayOf(j); const st = statusOf(j.status);
    h += `<tr data-id="${esc(j.id)}" class="${state.sel === j.id ? "sel" : ""} ${isPast(j) ? "past" : ""} ${state.checked.has(j.id) ? "checked" : ""}">
      <td class="c-name"><div class="name-cell"><input type="checkbox" class="chk rowchk" data-chk="${esc(j.id)}" ${state.checked.has(j.id) ? "checked" : ""} title="선택"><span class="mini-folder">${folderSVG("m" + i)}</span><span class="t">${pendingPill(j)}${typePill(j.type)}${checkPill(j)}<span class="tt">${esc(j.title)}</span>${isFresh(j) ? '<span class="newb" title="새로 뜬 공고">N</span>' : ""}<span class="co-m">${periodText(j) ? esc(periodText(j)) + " · " : ""}${esc(j.company)}</span></span></div></td>
      <td class="col-co sub">${esc(j.company)}</td>
      <td class="c-date sub">${dateOf(j)}</td>
      <td class="c-dday"><span class="dday ${d.cls}">${d.text}</span></td>
      <td class="col-period sub">${esc(periodText(j) || "–")}</td>
      <td class="col-src"><span class="tagdot"><span class="dot" style="background:${platformColor(j.platform)}"></span>${esc(j.platform)}</span></td>
      <td class="col-status"><button class="st-btn" data-st-id="${esc(j.id)}" title="클릭해서 상태 바꾸기"><span class="dot" style="background:${st.color};margin:0"></span>${st.label}<svg viewBox="0 0 10 10" width="8" height="8"><path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button></td>
      <td class="c-links"><div class="link-btns">${linkButtons(j)}</div></td>
    </tr>`;
  });
  return h + "</tbody></table>";
}

function renderGrid(list) {
  let h = `<div class="grid">`;
  list.forEach((j, i) => {
    const d = ddayOf(j); const st = statusOf(j.status);
    h += `<div class="gitem ${state.sel === j.id ? "sel" : ""}" data-id="${esc(j.id)}" title="${esc(j.company)} — ${esc(j.title)}">
      <div class="folder">${folderSVG("g" + i)}<span class="badge dday ${d.cls}">${d.text}</span></div>
      <div class="gtype">${pendingPill(j)}${typePill(j.type)}${checkPill(j)}</div>
      <div class="gname">${esc(j.title)}${isFresh(j) ? '<span class="newb" title="새로 뜬 공고">N</span>' : ""}</div>
      <div class="gco">${esc(j.company)}</div>
      <div class="gtags"><span class="dot" style="background:${platformColor(j.platform)}"></span>${j.status ? `<span class="dot" style="background:${st.color}"></span>` : ""}</div>
    </div>`;
  });
  return h + "</div>";
}

function renderContent() {
  const list = visibleJobs();
  const visIds = new Set(list.map((j) => j.id));
  for (const id of [...state.checked]) if (!visIds.has(id)) state.checked.delete(id);
  if (!list.length) {
    $("content").innerHTML = `<div class="empty">${folderSVG("e")}<div>${state.q ? "검색 결과가 없습니다" : "이 폴더에 항목이 없습니다"}</div></div>`;
  } else {
    $("content").innerHTML = state.view === "list" ? renderList(list) : renderGrid(list);
  }
  // 상태 표시줄
  const urgent = list.filter((j) => { const n = daysLeft(j.deadline); return n !== null && n >= 0 && n <= 7; }).length;
  $("statusbar").textContent = `${list.length}개 항목${urgent ? ` · 7일 이내 마감 ${urgent}건` : ""}`;
  $("tbTitle").textContent = locLabel(state.loc);
  $("pathbar").innerHTML = `${icon("home")}<span>한결</span><span class="sep">›</span><span>채용공고</span><span class="sep">›</span><span>${esc(locLabel(state.loc))}</span>`;
  $("viewList").classList.toggle("on", state.view === "list");
  $("viewGrid").classList.toggle("on", state.view === "grid");
  $("backBtn").disabled = !state.history.length;
  $("fwdBtn").disabled = !state.future.length;
  $("sortSel").value = state.sort;
  /* 저장 모드 배지 제거 (로그인 상태는 사이드바 하단에 표시) */
  $("addBtn").style.display = store.canEdit ? "" : "none";
  renderBulkBar();
  const all = $("content").querySelector(".allchk");
  if (all && all.dataset.some) all.indeterminate = true;
}

/* ───────────── 여러 개 한 번에 상태 바꾸기 ───────────── */
function renderBulkBar() {
  let bar = document.getElementById("bulkBar");
  const n = state.checked.size;
  if (!n) { if (bar) bar.remove(); return; }
  if (!bar) { bar = document.createElement("div"); bar.id = "bulkBar"; bar.className = "bulk-bar"; document.body.appendChild(bar); }
  bar.innerHTML = `<span class="bulk-n">${n}개 선택</span><span class="bulk-sep"></span>` +
    STATUS.map((st) => `<button data-bulk="${st.v}"><span class="dot" style="background:${st.color};margin:0"></span>${st.label}</button>`).join("") +
    `<span class="bulk-sep"></span><button class="bulk-clear" data-bulk-clear="1">선택 해제</button>`;
}
document.addEventListener("click", async (e) => {
  if (e.target.closest("[data-bulk-clear]")) { state.checked.clear(); renderContent(); return; }
  const b = e.target.closest("[data-bulk]"); if (!b) return;
  if (!store.canEdit) { toast("로그인해야 상태를 바꿀 수 있어요"); return; }
  const ids = [...state.checked]; const v = b.dataset.bulk;
  const bar = document.getElementById("bulkBar"); if (bar) bar.classList.add("busy");
  try {
    for (const id of ids) await store.upsert({ id, status: v });
    state.checked.clear();
    toast(`${ids.length}개를 '${statusOf(v).label}'(으)로 바꿨어요`);
  } catch (err) { console.error(err); toast("일부를 바꾸지 못했어요. 다시 시도해 주세요"); }
  renderContent();
});

function renderInspector() {
  const j = state.jobs.find((x) => x.id === state.sel);
  const insp = $("inspector");
  $("win").classList.toggle("insp-open", !!j);
  if (!j) { insp.classList.remove("open"); return; }
  insp.classList.add("open");
  const d = ddayOf(j);
  const ro = store.canEdit ? "" : "disabled";
  $("inspInner").innerHTML = `
    <div class="insp-head">
      <div class="folder">${folderSVG("i")}</div>
      <div><div style="margin-bottom:5px">${pendingPill(j)}${typePill(j.type)}${checkPill(j)}</div><div class="insp-title">${esc(j.title)}${isFresh(j) ? '<span class="newb" title="새로 뜬 공고">N</span>' : ""}</div><div class="insp-co">${esc(j.company)}</div></div>
      <button class="tb-btn insp-close" id="inspClose" title="닫기">${icon("close")}</button>
    </div>
    <div class="insp-sec">
      <div class="insp-actions">${linkButtons(j, true)}</div>
    </div>
    <div class="insp-sec">
      <h4>일반 정보</h4>
      <dl class="kv">
        <dt>서류 마감</dt><dd>${dateOf(j)} <span class="dday ${d.cls}" style="margin-left:4px">${d.text}</span></dd>
        <dt>고용형태</dt><dd>${esc(j.type || "확인 필요")}</dd>
        <dt>계약 기간</dt><dd>${esc(j.contract || "명시 없음")}</dd>
        <dt>출근·근무</dt><dd>${esc(j.start || "명시 없음")}</dd>
        <dt>보드</dt><dd>${BOARDS[j.board]?.label || "-"}</dd>
        <dt>직무</dt><dd>${esc(j.role || "-")}</dd>
        <dt>경력</dt><dd>${esc(j.career || "-")}</dd>
        <dt>근무지</dt><dd>${esc(j.location || "-")}</dd>
        <dt>출처</dt><dd><span class="tagdot"><span class="dot" style="background:${platformColor(j.platform)}"></span>${esc(j.platform)}</span></dd>
      </dl>
      ${needsCheck(j) ? `<p class="note checkbox-note" style="margin:10px 0 0"><b>원문에서 확인할 것</b> · ${esc(j.verify.join(", "))}</p>` : ""}
      ${j.note ? `<p class="note" style="margin:10px 0 0">${esc(j.note)}</p>` : ""}
    </div>
    <div class="insp-sec">
      <h4>지원 상태</h4>
      <div class="status-group">${STATUS.map((s) => `<button class="chip ${(j.status || "") === s.v ? "on" : ""}" data-status="${s.v}" ${ro}><span class="dot" style="background:${s.color};margin:0"></span>${s.label}</button>`).join("")}</div>
    </div>
    <div class="insp-sec">
      <h4>메모</h4>
      <textarea class="memo" id="memoIn" placeholder="자소서 문항, 준비할 포트폴리오 등" ${ro}>${esc(j.memo || "")}</textarea>
    </div>
    ${store.canEdit && j.pending ? `<div class="insp-sec"><button class="lbtn primary" id="reanalyzeBtn" style="width:100%;justify-content:center;height:32px">지금 다시 분석하기</button></div>` : ""}
    ${store.canEdit ? `<div class="insp-sec" style="display:flex;gap:8px">
      <button class="lbtn" id="editBtn" style="flex:1;justify-content:center;height:30px">편집</button>
      <button class="lbtn danger" id="delBtn" style="flex:1;justify-content:center;height:30px">삭제</button>
    </div>` : ""}
  `;
}

function render() { renderSidebar(); renderContent(); renderInspector(); }

/* ───────────── 이동 ───────────── */
function go(loc, push = true) {
  if (push) { state.history.push(state.loc); state.future = []; }
  state.loc = loc; state.sel = null; render();
}

/* ───────────── 이벤트 ───────────── */
function bind() {
  $("sidebar").addEventListener("click", async (e) => {
    const sec = e.target.closest(".side-h[data-sec]");
    if (sec) {
      let c = {};
      try { c = JSON.parse(localStorage.getItem("jobdash.collapsed") || "{}"); } catch {}
      c[sec.dataset.sec] = !c[sec.dataset.sec];
      try { localStorage.setItem("jobdash.collapsed", JSON.stringify(c)); } catch {}
      sec.classList.toggle("collapsed", c[sec.dataset.sec]);
      sec.nextElementSibling.classList.toggle("hide", c[sec.dataset.sec]);
      return;
    }
    const it = e.target.closest(".side-item");
    if (it) return go({ type: it.dataset.type, key: it.dataset.key });
    if (e.target.id === "loginBtn") { try { await store.login(); } catch (err) { toast("로그인 실패: " + err.code); } }
    if (e.target.id === "logoutBtn") await store.logout();
    if (e.target.id === "mergeBtn") { const r = await store.mergeSeed(); toast(r.added || r.removed || r.updated ? `추가 ${r.added} · 수정 ${r.updated} · 정리 ${r.removed}` : "이미 최신 상태입니다"); }
  });
  $("backBtn").onclick = () => { if (!state.history.length) return; state.future.push(state.loc); go(state.history.pop(), false); };
  $("fwdBtn").onclick = () => { if (!state.future.length) return; state.history.push(state.loc); go(state.future.pop(), false); };
  $("viewList").onclick = () => { state.view = "list"; localStorage.setItem("jobdash.view", "list"); renderContent(); };
  $("viewGrid").onclick = () => { state.view = "grid"; localStorage.setItem("jobdash.view", "grid"); renderContent(); };
  $("sortSel").onchange = (e) => { state.sort = e.target.value; renderContent(); };
  $("searchIn").oninput = (e) => { state.q = e.target.value; renderContent(); };

  $("content").addEventListener("click", (e) => {
    if (e.target.closest(".col-resizer") || colDrag.justEnded) { colDrag.justEnded = false; return; }
    const rc = e.target.closest(".rowchk");
    if (rc) {
      e.stopPropagation();
      const id = rc.dataset.chk;
      if (rc.checked) state.checked.add(id); else state.checked.delete(id);
      return renderContent();
    }
    const ac = e.target.closest(".allchk");
    if (ac) {
      e.stopPropagation();
      const list = visibleJobs();
      if (ac.checked) list.forEach((j) => state.checked.add(j.id)); else state.checked.clear();
      return renderContent();
    }
    const th = e.target.closest("th[data-sort]");
    if (th) {
      const k = th.dataset.sort;
      state.sort = state.sort === k ? k + "-desc" : k;
      return renderContent();
    }
    const stBtn = e.target.closest(".st-btn");
    if (stBtn) { e.stopPropagation(); openStatusMenu(stBtn); return; }
    if (e.target.closest("a")) return; // 링크 버튼은 그대로 이동
    const row = e.target.closest("[data-id]");
    state.sel = row ? row.dataset.id : null;
    renderContent(); renderInspector();
  });
  $("content").addEventListener("dblclick", (e) => {
    const row = e.target.closest("[data-id]"); if (!row) return;
    const j = state.jobs.find((x) => x.id === row.dataset.id);
    if (j) openLink(j.url);
  });

  $("inspector").addEventListener("click", async (e) => {
    if (e.target.closest("#inspClose")) { state.sel = null; renderContent(); renderInspector(); return; }
    const chip = e.target.closest(".chip[data-status]");
    if (chip && store.canEdit) { await store.upsert({ id: state.sel, status: chip.dataset.status }); return; }
    if (e.target.id === "delBtn") {
      const j = state.jobs.find((x) => x.id === state.sel);
      if (!j) return;
      if (e.target.dataset.armed) { await store.remove(j.id); state.sel = null; toast("삭제했습니다"); }
      else { e.target.dataset.armed = "1"; e.target.textContent = "한 번 더 누르면 삭제"; }
    }
    if (e.target.id === "reanalyzeBtn") {
      const j = state.jobs.find((x) => x.id === state.sel); if (!j) return;
      e.target.disabled = true; e.target.textContent = "분석 중…";
      let r = null; try { r = await analyzeLink(j.url); } catch {}
      if (r && r.ok) {
        const upd = { id: j.id, pending: false, title: r.title, company: r.company || j.company, platform: r.platform,
          board: (!j.board || j.board === "auto") ? (r.isBeauty ? "beauty" : "marketing") : j.board,
          type: j.type || r.type, contract: j.contract || r.contract, start: j.start || r.start, deadline: j.deadline || r.deadline,
          career: j.career || r.career, location: j.location || r.location, note: [j.note, r.note].filter(Boolean).join(" "), verify: r.verify };
        await store.upsert(upd); toast("분석 완료!");
      } else { e.target.disabled = false; e.target.textContent = "지금 다시 분석하기"; toast("아직 이 페이지를 읽지 못했어요. 아침 업데이트 때 다시 시도할게요"); }
      return;
    }
    if (e.target.id === "editBtn") openSheet(state.jobs.find((x) => x.id === state.sel));
  });
  let memoTimer;
  $("inspector").addEventListener("input", (e) => {
    if (e.target.id !== "memoIn" || !store.canEdit) return;
    clearTimeout(memoTimer); const id = state.sel; const v = e.target.value;
    memoTimer = setTimeout(() => store.upsert({ id, memo: v }), 600);
  });

  $("addBtn").onclick = () => openSheet(null);
  $("cancelBtn").onclick = closeSheet;
  $("sheetBg").addEventListener("click", (e) => { if (e.target.id === "sheetBg") closeSheet(); });
  $("saveBtn").onclick = saveSheet;

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "f") { e.preventDefault(); $("searchIn").focus(); return; }
    if (e.key === "Escape" && document.getElementById("stMenu")) { closeStatusMenu(); return; }
    if (e.key === "Escape") { if ($("sheetBg").classList.contains("open")) closeSheet(); else { state.sel = null; renderContent(); renderInspector(); } return; }
    if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      const list = visibleJobs(); if (!list.length) return;
      let i = list.findIndex((j) => j.id === state.sel);
      i = e.key === "ArrowDown" ? Math.min(list.length - 1, i + 1) : Math.max(0, i - 1);
      state.sel = list[i].id; renderContent(); renderInspector(); e.preventDefault();
    }
    if (e.key === "Enter" && state.sel) {
      const j = state.jobs.find((x) => x.id === state.sel); if (j) openLink(j.url);
    }
  });
}

/* ───────────── 상태 바로 바꾸기 메뉴 ───────────── */
function closeStatusMenu() { document.getElementById("stMenu")?.remove(); }
function openStatusMenu(btn) {
  const already = document.getElementById("stMenu");
  if (already && already.dataset.for === btn.dataset.stId) return closeStatusMenu();
  closeStatusMenu();
  if (!store.canEdit) { toast("로그인해야 상태를 바꿀 수 있어요"); return; }
  const id = btn.dataset.stId;
  const j = state.jobs.find((x) => x.id === id); if (!j) return;
  const m = document.createElement("div");
  m.id = "stMenu"; m.className = "st-menu"; m.dataset.for = id;
  m.innerHTML = STATUS.map((st) => `<button data-v="${st.v}" class="${(j.status || "") === st.v ? "on" : ""}"><span class="dot" style="background:${st.color};margin:0"></span>${st.label}${(j.status || "") === st.v ? '<span class="chk">✓</span>' : ""}</button>`).join("");
  document.body.appendChild(m);
  const r = btn.getBoundingClientRect();
  const top = Math.min(r.bottom + 4, window.innerHeight - m.offsetHeight - 8);
  m.style.left = Math.min(r.left, window.innerWidth - m.offsetWidth - 8) + "px";
  m.style.top = top + "px";
  m.addEventListener("click", async (ev) => {
    const b = ev.target.closest("button[data-v]"); if (!b) return;
    ev.stopPropagation(); closeStatusMenu();
    await store.upsert({ id, status: b.dataset.v });
    toast(`'${statusOf(b.dataset.v).label}'(으)로 바꿨어요`);
  });
}
document.addEventListener("click", (e) => { if (!e.target.closest("#stMenu") && !e.target.closest(".st-btn")) closeStatusMenu(); });
window.addEventListener("resize", closeStatusMenu);
document.addEventListener("scroll", (e) => { if (e.target === $("content")) closeStatusMenu(); }, true);

/* ───────────── 표 칸 너비 조절 (엑셀처럼) ───────────── */
const colDrag = { active: false, justEnded: false };
function bindColumnResize() {
  const content = $("content");
  content.addEventListener("mousedown", (e) => {
    const handle = e.target.closest(".col-resizer"); if (!handle) return;
    e.preventDefault(); e.stopPropagation();
    const table = content.querySelector("table.list");
    const ths = [...table.querySelectorAll("thead th")];
    // 드래그 시작 시 모든 칸의 현재 너비를 px로 고정
    const widths = {};
    ths.forEach((t) => { widths[t.dataset.col] = Math.round(t.getBoundingClientRect().width); });
    const th = handle.closest("th"); const key = th.dataset.col;
    const startX = e.clientX, startW = widths[key];
    Object.assign(colDrag, { active: true });
    document.body.classList.add("col-resizing");
    const apply = () => {
      ths.forEach((t) => { if (widths[t.dataset.col] != null && t.offsetParent !== null) t.style.width = widths[t.dataset.col] + "px"; });
      const total = ths.filter((t) => t.offsetParent !== null).reduce((a, t) => a + widths[t.dataset.col], 0);
      table.style.width = total + "px"; table.style.minWidth = "100%";
    };
    apply();
    const move = (ev) => { widths[key] = Math.max(48, startW + ev.clientX - startX); apply(); };
    const up = () => {
      document.removeEventListener("mousemove", move); document.removeEventListener("mouseup", up);
      document.body.classList.remove("col-resizing");
      colDrag.active = false; colDrag.justEnded = true; setTimeout(() => (colDrag.justEnded = false), 0);
      saveColWidths(widths);
    };
    document.addEventListener("mousemove", move); document.addEventListener("mouseup", up);
  });
  content.addEventListener("dblclick", (e) => {
    if (!e.target.closest(".col-resizer")) return;
    e.stopPropagation(); saveColWidths(null); renderContent(); toast("칸 너비를 원래대로 되돌렸어요");
  }, true);
}

/* ───────────── 추가/편집 시트 ───────────── */
function openSheet(job) {
  state.editing = job ? job.id : null;
  const f = $("jobForm"); f.reset();
  $("sheetTitle").textContent = job ? "공고 편집" : "새 공고 추가";
  const base = job || { board: "auto", platform: "auto", type: "" };
  ["board", "company", "title", "type", "contract", "start", "role", "career", "location", "platform", "url", "note"].forEach((k) => { if (base[k] != null) f.elements[k].value = base[k]; });
  f.elements.deadline.value = base.deadline || "";
  f.elements.always.checked = !!job && !job.deadline;
  $("sheetBg").classList.add("open");
  setTimeout(() => f.elements.company.focus(), 50);
}
function closeSheet() { $("sheetBg").classList.remove("open"); }
async function saveSheet() {
  const f = $("jobForm");
  if (!f.reportValidity()) return;
  const v = Object.fromEntries(new FormData(f).entries());
  const url = v.url.trim();
  const platform = v.platform === "auto" ? detectPlatform(url) : v.platform;
  const linkOnly = !state.editing && !v.title.trim();
  if (linkOnly) {
    const t = todayKST();
    const today = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
    const saveBtn = $("saveBtn"); saveBtn.disabled = true; saveBtn.textContent = "분석 중…";
    let r = null;
    try { r = await analyzeLink(url); } catch (err) { console.warn("분석 실패", err); }
    saveBtn.disabled = false; saveBtn.textContent = "저장";
    const userDeadline = f.elements.always.checked ? null : v.deadline || null;
    if (r && r.ok) {
      const job = {
        id: "u-" + Date.now().toString(36), pending: false, url,
        board: v.board === "auto" ? (r.isBeauty ? "beauty" : "marketing") : v.board,
        platform: v.platform === "auto" ? r.platform : platform,
        company: v.company.trim() || r.company || r.platform, title: r.title,
        role: v.role.trim(), career: v.career.trim() || r.career, location: v.location.trim() || r.location,
        type: v.type || r.type, contract: v.contract.trim() || r.contract, start: v.start.trim() || r.start,
        deadline: userDeadline || r.deadline,
        note: [v.note.trim(), r.note].filter(Boolean).join(" "),
        verify: r.verify.filter((x) => !(x === "마감일" && userDeadline) && !(x === "고용형태" && v.type)),
        status: "", memo: "", addedAt: Date.now(), foundAt: today,
        searchUrl: `https://www.saramin.co.kr/zf_user/search?searchword=${encodeURIComponent(v.company.trim() || r.company || "")}`,
      };
      if (!job.verify.length) delete job.verify;
      await store.upsert(job);
      closeSheet(); state.sel = job.id;
      if (state.loc.type === "board" && state.loc.key !== job.board) go({ type: "board", key: job.board }); else render();
      toast(`분석 완료 · ${job.board === "beauty" ? "뷰티" : "마케팅 · 광고"} 보드에 추가했어요`);
      return;
    }
    // 분석 실패 → 분석 대기로 넣고 아침 업데이트 때 다시 시도
    const job = {
      id: "u-" + Date.now().toString(36), pending: true, board: v.board, url, platform,
      company: v.company.trim() || platform, title: `${platform} 공고 (분석 대기)`,
      role: v.role.trim(), career: v.career.trim(), location: v.location.trim(), note: v.note.trim(),
      type: v.type || "", contract: v.contract.trim() || null, start: v.start.trim() || null,
      deadline: userDeadline, verify: ["공고 정보 — 자동 분석 실패, 아침 업데이트 때 다시 분석"],
      status: "", memo: "", addedAt: Date.now(), foundAt: today,
    };
    await store.upsert(job);
    closeSheet(); state.sel = job.id; render();
    toast("이 사이트는 바로 읽지 못했어요. 분석 대기로 넣고 내일 아침 다시 분석할게요");
    return;
  }
  if (!v.company.trim() || !v.title.trim()) { toast("직접 입력할 땐 회사와 공고명을 적어 주세요"); return; }
  const job = {
    id: state.editing || "u-" + Date.now().toString(36),
    board: v.board === "auto" ? (state.loc.type === "board" ? state.loc.key : "beauty") : v.board, company: v.company.trim(), title: v.title.trim(), role: v.role.trim(), career: v.career.trim(),
    location: v.location.trim(), platform, url, note: v.note.trim(),
    type: v.type, contract: v.contract.trim() || null, start: v.start.trim() || null,
    deadline: f.elements.always.checked ? null : v.deadline || null,
    searchUrl: `https://www.saramin.co.kr/zf_user/search?searchword=${encodeURIComponent(v.company.trim())}`,
  };
  if (!state.editing) {
    const t = todayKST();
    Object.assign(job, { status: "", memo: "", addedAt: Date.now(), foundAt: `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}` });
  }
  await store.upsert(job);
  closeSheet(); state.sel = job.id;
  if (job.board && state.loc.type === "board" && state.loc.key !== job.board) go({ type: "board", key: job.board });
  toast(state.editing ? "수정했습니다" : "공고를 추가했습니다");
}

function openLink(u) { const a = document.createElement("a"); a.href = safeUrl(u); a.target = "_blank"; a.rel = "noopener"; document.body.appendChild(a); a.click(); a.remove(); }

/* ───────────── 토스트 ───────────── */
let toastTimer;
function toast(msg) {
  const t = $("toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

/* ───────────── 시작 ───────────── */
(async function main() {
  const useFirebase = !!(firebaseConfig && firebaseConfig.apiKey);
  // Firebase가 늦게 뜨더라도 최신 공고 목록은 먼저 보여줌
  state.jobs = mergeView([]);
  store = { mode: "loading", canEdit: false, user: null };
  bind();
  bindColumnResize();
  render();
  store = useFirebase ? new FireStore() : new LocalStore();
  try { await store.init(); }
  catch (err) {
    console.error(err); toast("Firebase 초기화 실패 — 로컬 모드로 전환합니다");
    store = new LocalStore(); await store.init();
  }
  store.subscribe((jobs) => {
    state.jobs = jobs.length || store.mode === "local" || store.loaded ? jobs : state.jobs;
    render();
  });
})();
