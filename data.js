// 공고 데이터 — 매일 오전 자동 업데이트로 갱신됩니다.
// 수집 조건: 신입·인턴 지원 가능 / 어학·제2외국어 필수 요건 없음 / 뷰티는 마케팅·BM·MD·AE 등 마케팅 관련 직무 전체
//
// 필드 설명
//  board     "beauty" | "marketing"
//  type      말머리: "정규직" | "계약직" | "전환형 인턴" | "체험형 인턴" | "인턴" | "아르바이트"
//  contract  계약·인턴 기간 (예: "3개월"), 정규직 수습은 note에 기재. 없으면 null
//  start     공고에 명시된 출근 시작일/근무 기간 (예: "2027.01.11 ~ 06.18"), 없으면 null
//  deadline  "YYYY-MM-DD" 또는 null(채용 시 마감·미확인)
//  foundAt   이 대시보드에 처음 추가된 날짜 (NEW 표시용)

export const UPDATED_AT = "2026-12-18";

const q = (s) => encodeURIComponent(s);
const saramin = (name) => `https://www.saramin.co.kr/zf_user/search?searchword=${q(name)}`;
const jobkorea = (name) => `https://www.jobkorea.co.kr/Search/?stext=${q(name)}`;

export const SEED_JOBS = [
  // ───────── 뷰티 ─────────
  {
    id: "b-kioskin", board: "beauty", company: "㈜키오스킨",
    title: "[글로벌 뷰티 기업] SNS 인플루언서 마케터",
    role: "인플루언서·SNS 마케팅", career: "신입·경력", type: "정규직", contract: null, start: null,
    location: "서울 강남구 (역삼동)", deadline: "2026-12-25", platform: "사람인",
    url: "https://freehire.me/jobs/geulrobeol-byuti-gieob-sns-inpeulrueonseo-maketeo-caeyong-ju-kioseukin-b47b422n",
    searchUrl: saramin("키오스킨"), foundAt: "2026-12-18",
    note: "어학 필수 요건 명시 없음",
  },
  {
    id: "b-bmsmile", board: "beauty", company: "비엠스마일",
    title: "뷰티 브랜드 마케터 (신입/경력)",
    role: "브랜드·IMC·SNS", career: "신입·경력", type: "정규직", contract: null, start: null,
    location: "서울 강남구", deadline: "2026-12-27", platform: "링커리어",
    url: "https://linkareer.com/activity/353128",
    searchUrl: saramin("비엠스마일"), foundAt: "2026-12-18",
    note: "채용 시 마감 공고(게시 종료 12/27). 링커리어 요약 기준 정규직. 어학 요건 없음",
  },
  {
    id: "b-celora-content", board: "beauty", company: "(주)셀로라",
    title: "[뷰티 브랜드] 콘텐츠 마케터 (신입 가능)",
    role: "콘텐츠·SNS·디지털", career: "경력무관 (신입 가능)", type: "정규직", contract: null, start: null,
    location: "서울 강남구", deadline: "2026-12-27", platform: "사람인",
    url: "https://freehire.me/api/v1/go/byuti-beuraendeu-kontenceu-maketeo-caeyong-sinib-ganeung-ju-selrora-xt7hidcx?src=web",
    searchUrl: saramin("셀로라"), foundAt: "2026-12-18",
    note: "고용형태 '정규직 외'로 표기 — 원문 확인 필요. 어학 요건 명시 없음",
  },
  {
    id: "b-celora-intern", board: "beauty", company: "(주)셀로라",
    title: "[뷰티 브랜드] 인플루언서 마케터 인턴",
    role: "인플루언서 마케팅", career: "경력무관", type: "인턴", contract: null, start: null,
    location: "서울 강남구", deadline: "2026-12-27", platform: "사람인",
    url: "https://freehire.me/jobs/byuti-beuraendeu-inpeulrueonseo-maketeo-inteon-caeyong-ju-selrora-tlbtpnkp",
    searchUrl: saramin("셀로라"), foundAt: "2026-12-18",
    note: "체험형/전환형·기간 미기재. 어학 요건 명시 없음",
  },
  {
    id: "b-dermajec", board: "beauty", company: "더마젝",
    title: "[화장품/뷰티] 브랜드 마케팅 담당자 (신입/경력)",
    role: "브랜드 마케팅", career: "신입·경력", type: "정규직", contract: null, start: null,
    location: "경기 성남시 중원구", deadline: "2026-12-31", platform: "사람인",
    url: "https://freehire.me/jobs/hwajangpum-byuti-beuraendeu-maketing-damdangja-sinib-gyeongryeog-deomajeg-tjosbzld",
    searchUrl: saramin("더마젝"), foundAt: "2026-12-18",
    note: "어학 요건 명시 없음",
  },
  {
    id: "b-knbeauty", board: "beauty", company: "㈜케이엔뷰티",
    title: "채용연계형 마케팅 인턴",
    role: "마케팅", career: "인턴", type: "전환형 인턴", contract: null, start: null,
    location: "서울 강남구 (대치동)", deadline: "2027-01-02", platform: "사람인",
    url: "https://freehire.me/jobs/keienbyuti-caeyongyeongyehyeong-maketing-inteon-mojib-ju-keienbyuti-dgzqgloe",
    searchUrl: saramin("케이엔뷰티"), foundAt: "2026-12-18",
    note: "인턴 기간·업무·어학 요건은 원문에서 확인 필요",
  },
  {
    id: "b-jmconsulting", board: "beauty", company: "제이엠컨설팅(주)",
    title: "뷰티&소비재 홍보대행사 인턴 & 신입",
    role: "뷰티 브랜드 PR·인플루언서·팝업", career: "신입·인턴 (경력무관)", type: "전환형 인턴", contract: "3개월", start: null,
    location: "서울 강남구 (선릉로)", deadline: "2027-01-03", platform: "사람인",
    url: "https://freehire.me/jobs/byuti-amp-sobijae-hongbo-daehaengsa-inteon-amp-sinib-mojib-jeiemkeonseolting-ju-vmubka2d",
    searchUrl: saramin("제이엠컨설팅 홍보"), foundAt: "2026-12-18",
    note: "인턴 3개월 후 평가로 정규직 전환 가능. 실무 경험은 우대사항. 어학 요건 없음",
  },
  {
    id: "b-cellfit", board: "beauty", company: "㈜셀핏뷰티",
    title: "화장품 브랜드 마케팅 담당자",
    role: "브랜드·인플루언서·SNS", career: "경력 요건 없음 (실무 경험 우대)", type: "정규직", contract: null, start: null,
    location: "경기 고양시 덕양구", deadline: "2027-01-09", platform: "사람인",
    url: "https://freehire.me/jobs/hwajangpum-beuraendeu-maketing-damdangja-caeyong-ju-selpisbyuti-doraujtk",
    searchUrl: saramin("셀핏뷰티"), foundAt: "2026-12-18",
    note: "해외 마케팅 경험은 우대사항(어학 필수 아님)",
  },
  {
    id: "b-nanorecipe", board: "beauty", company: "(주)앱톤 · 나노레시피",
    title: "[나노레시피] 국내 인플루언서 마케터",
    role: "인플루언서 마케팅", career: "경력무관 (신입 가능)", type: "계약직", contract: "3개월", start: null,
    location: "서울 영등포구 (당산)", deadline: "2027-01-09", platform: "사람인",
    url: "https://freehire.me/jobs/nanoresipi-gugnae-inpeulrueonseo-maketeo-ju-aebton-hhjr3h7e",
    searchUrl: saramin("앱톤 나노레시피"), foundAt: "2026-12-18",
    note: "계약직 3개월 후 정규직 전환 가능, 또는 정규직(수습 3개월) 중 택. 어학 요건 없음",
  },
  {
    id: "b-dalba-brand", board: "beauty", company: "㈜달바글로벌",
    title: "브랜드마케팅팀 인턴",
    role: "브랜드 마케팅", career: "인턴·신입", type: "인턴", contract: null, start: null,
    location: "서울 마포구", deadline: null, platform: "잡코리아",
    url: "https://m.jobkorea.co.kr/Company/42257252/Recruit",
    searchUrl: jobkorea("달바글로벌 브랜드마케팅팀 인턴"), foundAt: "2026-12-18",
    note: "마감일·기간·어학 요건 미확인 — 잡코리아 채용 목록에서 확인. 일본·글로벌 포지션은 어학 필요해 제외함",
  },

  // ───────── 마케팅 · 광고대행사 ─────────
  {
    id: "m-playd", board: "marketing", company: "플레이디",
    title: "[신입] 2027년 상반기 퍼포먼스마케팅AE (인센티브제)",
    role: "퍼포먼스 마케팅 AE", career: "신입", type: "인턴", contract: null, start: null,
    location: "경기 성남시 분당구", deadline: "2026-12-20", platform: "기업 홈페이지",
    url: "https://playdcareer.ninehire.site/job_posting/p92Ln2sS",
    searchUrl: saramin("플레이디 퍼포먼스마케팅AE"), foundAt: "2026-12-18",
    note: "채용 페이지에 '인턴 · 계약직'으로 표기 — 기간은 원문 확인. 마감 12/20은 사람인 목록 기준",
  },
  {
    id: "m-tbwa-perf", board: "marketing", company: "퍼포먼스바이TBWA",
    title: "2027 상반기 신입·경력 공개채용",
    role: "퍼포먼스 마케팅", career: "신입·경력", type: "정규직", contract: null, start: null,
    location: "서울 용산구", deadline: "2026-12-23", platform: "사람인",
    url: "https://freehire.me/jobs/peopomeonseubaitbwa-2027-sangbangi-sinib-gyeongryeog-gonggaecaeyong-peopomeonseubaitibideobeulyuei-o27bulv7",
    searchUrl: jobkorea("퍼포먼스바이TBWA 2027"), foundAt: "2026-12-18",
    note: "잡코리아 표기 연봉 4,500~4,800만원",
  },
  {
    id: "m-didimad", board: "marketing", company: "디딤애드",
    title: "2027년 상반기 온라인 마케팅 담당자 (신입/경력)",
    role: "검색광고·블로그·플레이스", career: "신입·경력 2년 이하", type: "정규직", contract: null, start: null,
    location: "대구 중구", deadline: "2026-12-26", platform: "사람인",
    url: "https://freehire.me/jobs/2027nyeon-sangbangi-onrain-maketing-damdangja-caeyong-sinib-gyeongryeogjig-didimaedeu-66k4un7u",
    searchUrl: saramin("디딤애드"), foundAt: "2026-12-18",
    note: "수습 2개월. 병원 온라인 마케팅 대행 중심",
  },
  {
    id: "m-rnr", board: "marketing", company: "(주)알앤알스퀘어",
    title: "광고대행사 브랜드 AE (전략기획 / 신입, 경력)",
    role: "브랜드 AE·인플루언서", career: "경력무관 (신입 가능)", type: "정규직", contract: null, start: null,
    location: "서울 강남구", deadline: "2026-12-27", platform: "사람인",
    url: "https://freehire.me/jobs/gwanggodaehaengsa-beuraendeu-ae-caeyong-jeonryaggihoeg-sinib-gyeongryeog-ju-alaenalseukweeo-ta34d52v",
    searchUrl: saramin("알앤알스퀘어"), foundAt: "2026-12-18",
    note: "연봉 3,200만원~ 표기",
  },
  {
    id: "m-mpinteractive", board: "marketing", company: "(주)엠피인터랙티브",
    title: "공식대행사 퍼포먼스 광고 마케터(AE) 신입/경력",
    role: "퍼포먼스 AE·매체영업", career: "경력무관 (신입 가능)", type: "정규직", contract: null, start: null,
    location: "서울 구로구", deadline: "2026-12-27", platform: "사람인",
    url: "https://freehire.me/jobs/gongsigdaehaengsa-peopomeonseu-gwanggo-maketeo-ae-sinib-gyeongryeog-caeyong-ju-empiinteoraegtibeu-cb6kpg4f",
    searchUrl: saramin("엠피인터랙티브"), foundAt: "2026-12-18", note: "",
  },
  {
    id: "m-cu", board: "marketing", company: "㈜씨유기획",
    title: "광고대행사 AE 신입/경력직",
    role: "광고기획 AE", career: "신입·경력", type: "정규직", contract: null, start: null,
    location: "서울 금천구", deadline: "2026-12-30", platform: "사람인",
    url: "https://freehire.me/jobs/ssiyugihoeg-gwanggodaehaengsa-ae-sinib-gyeongryeogjig-caeyong-ju-ssiyugihoeg-cgprimax",
    searchUrl: saramin("씨유기획"), foundAt: "2026-12-18",
    note: "연봉 3,000~4,500만원 표기",
  },
  {
    id: "m-vanced", board: "marketing", company: "밴스드",
    title: "[신입] 광고 콘텐츠 마케터 (풀퍼널 페이드 그로스)",
    role: "광고 콘텐츠·그로스", career: "신입", type: "정규직", contract: null, start: null,
    location: "서울 송파구", deadline: "2027-01-05", platform: "사람인",
    url: "https://freehire.me/jobs/sinib-gwanggo-kontenceu-maketeo-pulpeoneol-peideu-geuroseu-maketing-baenseudeu-xedidti4",
    searchUrl: saramin("밴스드"), foundAt: "2026-12-18", note: "",
  },
  {
    id: "m-telbix", board: "marketing", company: "(주)텔빅스",
    title: "신입 퍼포먼스 마케터 / 네이버 광고대행사",
    role: "검색광고·퍼포먼스", career: "신입", type: "정규직", contract: null, start: null,
    location: "서울 금천구", deadline: "2027-01-06", platform: "사람인",
    url: "https://freehire.me/jobs/10siculgeun-5sitoegeun-sinib-peopomeonseu-maketeo-neibeo-gwanggodaehaengsa-ju-telbigseu-stl55cty",
    searchUrl: saramin("텔빅스"), foundAt: "2026-12-18",
    note: "10시 출근 · 5시 퇴근",
  },
  {
    id: "m-ootb", board: "marketing", company: "오오티비㈜ (ootb)",
    title: "2027년 마케팅 AE 신입사원 공채",
    role: "IMC 캠페인 AE", career: "신입 (졸업예정자 가능)", type: "정규직", contract: null, start: null,
    location: "서울 마포구 (상암)", deadline: "2027-01-31", platform: "사람인",
    url: "https://freehire.me/jobs/ootb-2027nyeon-maketing-ae-sinibsaweon-gongcae-ootibi-ju-uaq7s3dq",
    searchUrl: saramin("오오티비 ootb"), foundAt: "2026-12-18",
    note: "4년제 졸업(예정)자, 주 2회 재택",
  },
];
