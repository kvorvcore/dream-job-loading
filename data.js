// 공고 데이터 — 매일 오전 자동 업데이트로 갱신됩니다.
// 수집 조건: 신입·인턴 지원 가능 / 어학·제2외국어 필수 요건 없음 / 뷰티는 마케팅·BM·MD·AE 등 마케팅 관련 직무 전체
//
// 필드 설명
//  board     "beauty" | "marketing"
//  type      말머리: "정규직" | "계약직" | "전환형 인턴" | "체험형 인턴" | "인턴" | "아르바이트"
//  contract  계약·인턴 기간 (예: "3개월"), 정규직 수습은 note에 기재. 없으면 null
//  start     공고에 명시된 출근 시작일/근무 기간 (예: "2027.01.11 ~ 06.18"), 없으면 null
//  deadline  "YYYY-MM-DD" 또는 null(채용 시 마감·미확인)
//  foundAt   이 대시보드에 처음 추가된 날짜 (N 표시용)
//  verify    원문에서 확인하지 못한 항목 목록 (예: ["마감일", "신입 가능 여부"]). 있으면 '확인 필요' 배지가 붙음

export const UPDATED_AT = "2026-12-18";

const q = (s) => encodeURIComponent(s);
const saramin = (name) => `https://www.saramin.co.kr/zf_user/search?searchword=${q(name)}`;
const jobkorea = (name) => `https://www.jobkorea.co.kr/Search/?stext=${q(name)}`;
const jk = (id) => `https://www.jobkorea.co.kr/Recruit/GI_Read/${id}`;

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
  { id: "b-celora-intern", board: "beauty", company: "(주)셀로라", title: "[뷰티 브랜드] 인플루언서 마케터 인턴", role: "인플루언서 마케팅", career: "경력무관", type: "인턴", contract: null, start: null, location: "서울 강남구", deadline: "2026-12-27", platform: "사람인", url: "https://freehire.me/api/v1/go/byuti-beuraendeu-inpeulrueonseo-maketeo-inteon-caeyong-ju-selrora-tlbtpnkp?src=web", searchUrl: saramin("셀로라"), foundAt: "2026-12-18", verify: ["인턴 기간", "체험형/전환형"], note: "공고 원문에 인턴 기간·전환 여부가 적혀 있지 않음. 어학 요건 없음" },
  {
    id: "b-dermajec", board: "beauty", company: "더마젝",
    title: "[화장품/뷰티] 브랜드 마케팅 담당자 (신입/경력)",
    role: "브랜드 마케팅", career: "신입·경력", type: "정규직", contract: null, start: null,
    location: "경기 성남시 중원구", deadline: "2026-12-31", platform: "사람인",
    url: "https://freehire.me/jobs/hwajangpum-byuti-beuraendeu-maketing-damdangja-sinib-gyeongryeog-deomajeg-tjosbzld",
    searchUrl: saramin("더마젝"), foundAt: "2026-12-18",
    note: "어학 요건 명시 없음",
  },
  { id: "b-knbeauty", board: "beauty", company: "㈜케이엔뷰티", title: "채용연계형 마케팅 인턴", role: "마케팅", career: "인턴", type: "전환형 인턴", contract: null, start: null, location: "서울 강남구 (대치동)", deadline: "2027-01-02", platform: "사람인", url: "https://freehire.me/api/v1/go/keienbyuti-caeyongyeongyehyeong-maketing-inteon-mojib-ju-keienbyuti-dgzqgloe?src=web", searchUrl: saramin("케이엔뷰티"), foundAt: "2026-12-18", verify: ["인턴 기간", "업무 내용"], note: "공고 원문에 제목 외 상세 내용이 거의 없음. 어학 요건 명시 없음" },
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

  { id: "b-rael-bm", board: "beauty", company: "라엘코리아", title: "상품기획(BM) 인턴 (정규직 전환형)", role: "BM·신제품 기획·시장조사", career: "대학생·신입", type: "전환형 인턴", contract: "3개월 + 3개월", start: null, location: "확인 필요", deadline: "2027-01-31", platform: "기업 홈페이지", url: "https://glc.yonsei.ac.kr/notice/?mod=document&uid=2265", searchUrl: saramin("라엘코리아"), foundAt: "2026-12-18", note: "'2027년 1월까지' 모집이라 1/31로 표시. 3개월 기간제 → 평가 → 3개월 연장 → 정규직 전환 결정. 영어는 우대사항" },
  { id: "b-mrp", board: "beauty", company: "MRP 코스메틱", title: "[MRP COSMETIC] 콘텐츠 마케터 모집", role: "브랜드·콘텐츠 마케팅", career: "경력 요건 없음 (경력은 우대, 4년제 대졸)", type: "정규직", contract: null, start: null, location: "서울 영등포구 (선유도역)", deadline: "2027-01-14", platform: "사람인", url: "https://freehire.me/api/v1/go/mrp-cosmetic-kontenceu-maketeo-mojib-mrp-koseumetig-662b76el?src=web", searchUrl: saramin("MRP 코스메틱"), foundAt: "2026-12-18", note: "비건 스킨케어 브랜드, 연봉 4,000~4,500만원 표기. 중국어 자격증은 우대(필수 아님)" },
  { id: "b-breedb", board: "beauty", company: "브리드비인터내셔널", title: "[판교] 뷰티브랜드 퍼포먼스 마케팅 담당자 (신입)", role: "퍼포먼스 마케팅", career: "경력무관 (신입)", type: "정규직", contract: null, start: null, location: "경기 성남시 분당구 (판교)", deadline: "2027-01-05", platform: "잡코리아", url: jk(50317951), searchUrl: jobkorea("브리드비인터내셔널"), foundAt: "2026-12-18", note: "수습 3개월. 영어는 우대(필수 아님). 공고에 대구 주소도 함께 적혀 있어 근무지는 면접 때 확인" },
  { id: "b-lucid", board: "beauty", company: "㈜루씨드 (잇퓨)", title: "[뷰티브랜드 잇퓨] MD/마케팅 인턴", role: "MD·온라인 마케팅", career: "경력무관", type: "전환형 인턴", contract: "3개월", start: null, location: "서울 성동구 (성수)", deadline: null, platform: "잡코리아", url: jk(49940749), searchUrl: jobkorea("잇퓨 인턴"), foundAt: "2026-12-18", verify: ["현재 모집 여부"], note: "상시모집 공고. 10월 이후 페이지를 새로 확인하지 못해 지금도 모집 중인지 확인 필요" },
  { id: "b-verish", board: "beauty", company: "㈜딥다이브 (베리시)", title: "[베리시] 국내 인플루언서 마케터 인턴", role: "인플루언서 마케팅", career: "신입", type: "전환형 인턴", contract: "6개월", start: null, location: "서울 성동구 (무신사성수)", deadline: null, platform: "잡코리아", url: jk(50091141), searchUrl: jobkorea("베리시 인플루언서"), foundAt: "2026-12-18", verify: ["현재 모집 여부"], note: "상시모집, 정규직 전환 가능. 10월 이후 페이지를 새로 확인하지 못함" },

  { id: "b-offbeauty-mkt", board: "beauty", company: "㈜큐앤드비인터내셔날 (오프뷰티)", title: "[오프뷰티] 뷰티 마케팅 담당자 (신입, 2년차 미만)", role: "인플루언서 시딩·바이럴·SNS·오프라인 프로모션", career: "신입 또는 경력 2년 이하", type: "정규직", contract: null, start: null, location: "서울 강남구 (논현동)", deadline: "2027-01-05", platform: "잡코리아", url: jk(50317911), searchUrl: saramin("큐앤드비인터내셔날"), foundAt: "2026-12-18", note: "외국어는 우대사항(필수 아님)" },
  { id: "b-offbeauty-all", board: "beauty", company: "㈜큐앤드비인터내셔날 (오프뷰티)", title: "[OFF BEAUTY] 각 부문별 대규모 채용 — 마케팅 부문", role: "브랜드 마케팅·프로모션·콘텐츠 운영", career: "신입·경력", type: "정규직", contract: null, start: null, location: "서울 강남구 (논현동)", deadline: "2027-01-16", platform: "사람인", url: "https://freehire.me/jobs/off-beauty-gag-bumunbyeol-daegyumo-caeyong-ju-kyuaendeubiinteonaesyeonal-conwputb", searchUrl: jobkorea("오프뷰티 각 부문별 대규모 채용"), foundAt: "2026-12-18", note: "매장직·마케팅·해외마케팅 등 여러 부문 동시 채용. 지원 시 마케팅 부문 선택. 어학은 우대사항" },
  { id: "b-aprilskin", board: "beauty", company: "㈜에이피알 (에이프릴스킨)", title: "[마케팅] 에이프릴스킨 온라인 마케팅 채용연계형 인턴", role: "온라인·인플루언서 마케팅", career: "인턴 (대졸 신입 기준)", type: "전환형 인턴", contract: null, start: null, location: "서울 송파구 (롯데월드타워)", deadline: "2027-01-31", platform: "기타", url: "https://freehire.me/jobs/maketing-eipeurilseukin-onrain-maketing-caeyongyeongyehyeong-inteonsaweon-mojib-ju-eipial-npfbfuut", searchUrl: saramin("에이피알 에이프릴스킨 인턴"), foundAt: "2026-12-18", verify: ["인턴 기간"], note: "인턴 월 300만원, 정규직 전환 시 연봉 5,000만원. 국내 브랜드 마케팅팀" },
  { id: "b-glowm", board: "beauty", company: "㈜더그로스 (글로우엠)", title: "[인턴] 글로우엠 인플루언서 마케터", role: "인플루언서 마케팅 (뷰티 디바이스)", career: "인턴 (휴학생 가능)", type: "인턴", contract: "6개월", start: null, location: "서울 송파구 (잠실동)", deadline: "2027-01-31", platform: "기타", url: "https://freehire.me/jobs/inteon-geulrouem-inpeulrueonseo-maketeo-ju-deogeuroseu-opommv3y", searchUrl: saramin("더그로스 글로우엠"), foundAt: "2026-12-18", note: "계약직 형태 인턴 6개월, 월 220만원. 경험은 우대사항" },
  { id: "b-makeupi", board: "beauty", company: "메이크업아이㈜", title: "온라인 쇼핑몰 MD 신입사원", role: "온라인 MD·기획전·상품기획", career: "신입 (초대졸 이상, 졸업예정자 가능)", type: "정규직", contract: null, start: null, location: "확인 필요", deadline: "2027-01-11", platform: "사람인", url: "https://freehire.me/jobs/meikeueobai-ju-onrain-syopingmol-md-sinibsaweon-mojib-meikeueobai-ju-ahlvis3w", searchUrl: saramin("메이크업아이"), foundAt: "2026-12-18", verify: ["고용형태", "근무지"], note: "화장품 온라인 쇼핑몰(오픈마켓 화장품 카테고리 1위)" },
  { id: "b-logan-online", board: "beauty", company: "주식회사 로건", title: "화장품 브랜드 온라인 MD", role: "기획·브랜드·리테일 MD", career: "신입·경력", type: "정규직", contract: null, start: null, location: "서울 강남구", deadline: "2027-02-02", platform: "사람인", url: "https://freehire.me/jobs/hwajangpum-beuraendeu-onrain-md-caeyong-jusighoesa-rogeon-ohwjl7gh", searchUrl: saramin("로건 화장품 MD"), foundAt: "2026-12-18", note: "고졸 이상" },
  { id: "b-logan-ds", board: "beauty", company: "㈜로건", title: "[복지우수] (신입/경력) DS 화장품 MD", role: "화장품 MD", career: "신입·경력", type: "정규직", contract: null, start: null, location: "서울 강남구 (도곡동)", deadline: "2027-01-04", platform: "사람인", url: "https://freehire.me/jobs/bogjiusu-jeonyongkape-sinib-gyeongryeog-ds-hwajangpum-md-jeonmun-inryeog-caeyong-ju-rogeon-pgg6t2ag", searchUrl: saramin("로건 DS 화장품 MD"), foundAt: "2026-12-18", note: "" },
  { id: "b-wellbeingspa", board: "beauty", company: "㈜웰빙앤스파", title: "광고 영상 기획·제작 및 콘텐츠 마케터 (신입/경력)", role: "콘텐츠·광고 영상 기획", career: "신입·경력", type: "정규직", contract: null, start: null, location: "확인 필요", deadline: "2027-01-31", platform: "사람인", url: "https://freehire.me/jobs/ju-welbingaenseupa-gwanggo-yeongsang-gihoeg-jejag-mic-kontenceu-maketeo-caeyong-sinib-gyeongryeog-ju-welbingaenseupa-uih5z463", searchUrl: saramin("웰빙앤스파"), foundAt: "2026-12-18", verify: ["고용형태", "근무지"], note: "에스테틱 화장품 유통·뷰티 솔루션 기업" },
  { id: "b-dhcosmetic", board: "beauty", company: "(주)디에이치코스메틱 (페스틀로)", title: "화장품 브랜드 MD & 마케팅 담당자", role: "브랜드 마케팅·상세페이지·MD", career: "확인 필요 (경력은 우대사항)", type: "정규직", contract: null, start: null, location: "경기 성남시 분당구 (판교 이전 예정)", deadline: "2027-01-26", platform: "사람인", url: "https://freehire.me/jobs/beuraendeu-seongjangeul-hamgge-mandeuleogal-maketeoreul-mojibhabnida-ju-dieicikoseumetig-r3rvez7u", searchUrl: saramin("디에이치코스메틱"), foundAt: "2026-12-18", verify: ["신입 가능 여부"], note: "2명 채용. 마케팅·MD 경력은 우대사항으로만 적혀 있음" },
  { id: "b-wellrise", board: "beauty", company: "(주)웰라이즈", title: "[경기] 대졸 신입사원 (화장품 분야 영업/마케팅)", role: "화장품 원료 기술영업·마케팅", career: "신입 (졸업예정자 가능)", type: "정규직", contract: null, start: null, location: "경기", deadline: "2027-01-01", platform: "사람인", url: "https://freehire.me/jobs/gyeonggi-daejol-sinibsaweon-caeyong-hwajangpum-bunya-yeongeob-maketing-ju-welraijeu-fkm6mx2u", searchUrl: saramin("웰라이즈"), foundAt: "2026-12-18", note: "화장품 원료 회사. 영업 비중이 크고 운전면허 필요, 해외출장 있음" },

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
  { id: "m-tbwa-perf", board: "marketing", company: "퍼포먼스바이TBWA", title: "2027 상반기 공개채용 — 퍼포먼스마케터(신입)", role: "퍼포먼스 마케팅", career: "신입", type: "정규직", contract: null, start: null, location: "서울 용산구 (한강로)", deadline: "2026-12-23", platform: "잡코리아", url: jk(50513204), searchUrl: saramin("퍼포먼스바이TBWA"), foundAt: "2026-12-18", note: "여러 부문 중 신입 지원 가능한 건 퍼포먼스마케터(신입). 수습 3개월, 대졸 이상" },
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
  { id: "m-prsquare", board: "marketing", company: "㈜피알스퀘어", title: "홍보 AE 신입 및 경력 (정규직)", role: "PR·홍보 AE", career: "신입·경력", type: "정규직", contract: null, start: null, location: "서울 강남구 (삼성동)", deadline: "2027-01-15", platform: "잡코리아", url: jk(50560709), searchUrl: jobkorea("피알스퀘어"), note: "수습 3개월. 홍보대행사. 어학 요건 명시 없음", foundAt: "2026-12-18" },
  { id: "m-univ", board: "marketing", company: "㈜유니브커뮤니케이션즈", title: "신입 광고 기획(AE)", role: "광고 기획 AE", career: "신입", type: "정규직", contract: null, start: null, location: "서울 강남구 (역삼동)", deadline: "2027-01-08", platform: "잡코리아", url: jk(50505613), searchUrl: saramin("유니브커뮤니케이션즈"), note: "수습 3개월, 대졸 이상", foundAt: "2026-12-18" },
  { id: "m-triplehm", board: "marketing", company: "트리플하이엠", title: "[신입] 퍼포먼스 마케팅 AE", role: "퍼포먼스 AE (광고세일즈)", career: "신입", type: "계약직", contract: "3개월", start: null, location: "서울 금천구 (가산) — 제목엔 성수", deadline: "2027-01-09", platform: "잡코리아", url: jk(50509290), searchUrl: jobkorea("트리플하이엠"), note: "계약직 3개월 후 정규직 전환 가능. 근무지 표기가 제목(성수)과 본문(가산)이 달라 확인 필요", foundAt: "2026-12-18" },
  { id: "m-addictive", board: "marketing", company: "㈜애딕티브", title: "디지털 마케팅 - 온라인 퍼포먼스 AE (인턴/신입)", role: "퍼포먼스 AE", career: "신입 (졸업예정자 가능)", type: "정규직", contract: null, start: null, location: "서울 서초구", deadline: "2026-12-23", platform: "잡코리아", url: jk(50419501), searchUrl: jobkorea("애딕티브"), note: "", foundAt: "2026-12-18" },
  { id: "m-within", board: "marketing", company: "㈜위딘미디어그룹", title: "디지털마케팅 기획자(AE) - 신입", role: "디지털 마케팅 기획 AE", career: "신입", type: "정규직", contract: null, start: null, location: "서울 구로구", deadline: "2026-12-31", platform: "잡코리아", url: jk(50465216), searchUrl: jobkorea("위딘미디어그룹"), foundAt: "2026-12-18", verify: ["고용형태"], note: "공고에 고용형태가 적혀 있지 않음" },
  { id: "m-butter", board: "marketing", company: "주식회사버터", title: "[강소기업] AE마케터 신입사원", role: "AE 마케터", career: "신입", type: "정규직", contract: null, start: null, location: "서울 금천구 (가산)", deadline: null, platform: "잡코리아", url: jk(50500701), searchUrl: jobkorea("주식회사버터 AE"), note: "상시채용, 학력무관", foundAt: "2026-12-18" },
  { id: "m-bigpicture", board: "marketing", company: "㈜빅픽처팀", title: "광고 기획팀 AE 신입/경력", role: "광고 기획 AE", career: "신입·경력", type: "정규직", contract: null, start: null, location: "서울 강남구 (역삼동)", deadline: "2027-01-14", platform: "잡코리아", url: jk(50532751), searchUrl: jobkorea("빅픽처팀"), note: "수습 3개월", foundAt: "2026-12-18" },
  { id: "m-aym", board: "marketing", company: "㈜에이와이엠", title: "온라인광고 AE 영업 신입&경력 마케터", role: "온라인 광고 AE·영업", career: "신입·경력", type: "정규직", contract: null, start: null, location: "서울 구로구", deadline: "2027-01-14", platform: "잡코리아", url: jk(50535538), searchUrl: jobkorea("에이와이엠"), note: "수습 3개월", foundAt: "2026-12-18" },
  { id: "m-emnet", board: "marketing", company: "㈜이엠넷", title: "퍼포먼스마케터AE 신입 (부산)", role: "퍼포먼스 AE", career: "신입", type: "정규직", contract: null, start: null, location: "부산 (공고 위치란엔 서울 구로구)", deadline: "2026-12-27", platform: "잡코리아", url: jk(50521319), searchUrl: jobkorea("이엠넷"), foundAt: "2026-12-18", note: "수습 3개월. 제목은 부산 근무, 위치란은 서울 본사 주소" },
  { id: "m-mirae", board: "marketing", company: "㈜미래아이엔씨", title: "네이버 공식 파트너사 정규직 AE 신입채용", role: "검색광고 AE·광고영업", career: "경력무관", type: "정규직", contract: null, start: null, location: "서울 금천구 (가산)", deadline: "2026-12-31", platform: "잡코리아", url: jk(50343910), searchUrl: jobkorea("미래아이엔씨"), foundAt: "2026-12-18", note: "수습 3개월. 기본 3,000만원 + 인센티브. 광고영업 비중이 큼" },
  { id: "m-fertilane", board: "marketing", company: "퍼틸레인", title: "게임마케팅AE 신입", role: "게임 마케팅 AE", career: "신입", type: "정규직", contract: null, start: null, location: "서울 강남구 (역삼동)", deadline: "2027-01-10", platform: "잡코리아", url: jk(50519630), searchUrl: jobkorea("퍼틸레인"), foundAt: "2026-12-18", note: "수습 3개월" },
  { id: "m-inad", board: "marketing", company: "㈜인애드컴퍼니", title: "[2027 신규채용] 바이럴 마케터 AE", role: "바이럴 마케팅 AE", career: "신입·경력", type: "정규직", contract: null, start: null, location: "경기 안산시 단원구", deadline: "2027-01-14", platform: "잡코리아", url: jk(50539729), searchUrl: jobkorea("인애드컴퍼니"), foundAt: "2026-12-18", note: "수습 3개월. AI 활용 가능자 우대" },
  { id: "m-cashwalk", board: "marketing", company: "넛지헬스케어㈜ (캐시워크)", title: "[캐시워크] 퍼포먼스마케팅 채용전환형 인턴", role: "퍼포먼스 마케팅", career: "신입 (대졸 이상)", type: "전환형 인턴", contract: "3개월", start: null, location: "서울 강남구 (역삼동)", deadline: "2026-12-23", platform: "잡코리아", url: jk(50417588), searchUrl: jobkorea("넛지헬스케어"), foundAt: "2026-12-18", note: "3개월 후 정규직 전환 가능" },
  { id: "m-komarketing", board: "marketing", company: "㈜케이오마케팅", title: "[주 34시간] 온라인 광고대행사(AE) 신입사원", role: "온라인 광고 AE", career: "신입", type: "정규직", contract: null, start: null, location: "서울 금천구 (가산)", deadline: "2027-01-17", platform: "잡코리아", url: jk(50558477), searchUrl: jobkorea("케이오마케팅"), foundAt: "2026-12-18", note: "주 34시간 근무" },
  { id: "m-wrtn", board: "marketing", company: "뤼튼테크놀로지스", title: "광고 사업 운영 인턴", role: "광고 사업 운영", career: "인턴", type: "인턴", contract: null, start: null, location: "서울", deadline: null, platform: "링커리어", url: "https://linkareer.com/activity/366769", searchUrl: saramin("뤼튼테크놀로지스"), foundAt: "2026-12-18", verify: ["인턴 기간"], note: "채용 시 마감. 링커리어 공고에 세부 조건이 적혀 있지 않음" },
  { id: "m-crazytive-sa", board: "marketing", company: "㈜크레이지티브", title: "[주4일] 네이버 검색광고 퍼포먼스 마케터 AE 신입", role: "검색광고·퍼포먼스 AE", career: "경력무관", type: "정규직", contract: null, start: null, location: "서울 구로구", deadline: "2027-02-12", platform: "잡코리아", url: jk(50541470), searchUrl: jobkorea("크레이지티브"), foundAt: "2026-12-18", note: "주 4일 근무. 정규직(수습 3개월) 또는 계약직 3개월(정규직 전환 가능) 중 선택 모집" },
  { id: "m-crazytive-ct", board: "marketing", company: "㈜크레이지티브", title: "[주4일] 광고대행사 네이버/메타 콘텐츠마케터 신입", role: "콘텐츠 마케팅", career: "신입·경력", type: "정규직", contract: null, start: null, location: "서울 구로구", deadline: "2027-02-12", platform: "잡코리아", url: jk(50541452), searchUrl: jobkorea("크레이지티브"), foundAt: "2026-12-18", note: "주 4일 근무. 정규직(수습 3개월) 또는 계약직 3개월(정규직 전환 가능)" },
  { id: "m-class101", board: "marketing", company: "(주)클래스101", title: "[채용연계형인턴] 콘텐츠 마케터", role: "콘텐츠·그로스 마케팅", career: "인턴", type: "전환형 인턴", contract: "3개월 (수습)", start: null, location: "확인 필요", deadline: "2027-01-04", platform: "사람인", url: "https://freehire.me/jobs/caeyongyeongyehyeonginteon-kontenceu-maketeo-ju-keulraeseu101-frmdiegr", searchUrl: saramin("클래스101"), foundAt: "2026-12-18", note: "정규직 전환형 인턴. 수습 3개월(평가에 따라 3개월 연장 가능), 조기 전환 가능" },
  { id: "m-365mc", board: "marketing", company: "365엠씨의원 (365mc)", title: "[신사역1분] 마케팅팀 청년 인턴 (1명)", role: "블로그·카페·인플루언서 마케팅 지원", career: "신입", type: "인턴", contract: "6개월", start: null, location: "서울 강남구 (신사역)", deadline: "2027-01-31", platform: "사람인", url: "https://freehire.me/jobs/sinsayeog1bun-ju-365mc-maketingtim-ceongnyeon-inteon-caeyong-1myeong-365emssiyiweon-avam4oga", searchUrl: saramin("365mc 마케팅팀 인턴"), foundAt: "2026-12-18", note: "월 220만원, 포트폴리오 첨부" },
  { id: "m-track03", board: "marketing", company: "트랙03 (track03)", title: "마케터 인턴 (정규직전환형)", role: "마케팅기획·블로그·인플루언서·SNS", career: "경력무관", type: "전환형 인턴", contract: null, start: null, location: "서울 서초구", deadline: "2027-01-03", platform: "사람인", url: "https://freehire.me/jobs/track03-maketeo-inteon-mojibhabnida-jeonggyujigjeonhwanhyeong-teuraeg03-track03-c2z3o3rc", searchUrl: saramin("트랙03"), foundAt: "2026-12-18", verify: ["인턴 기간"], note: "4년제 대졸 이상" },
  { id: "m-herstellar", board: "marketing", company: "뉴셀렉트㈜ (허스텔러)", title: "[허스텔러] 마케팅 인턴", role: "브랜드 마케팅", career: "인턴", type: "전환형 인턴", contract: "3개월 (최대 6개월)", start: null, location: "서울 성동구 (성수)", deadline: "2027-01-23", platform: "기타", url: "https://freehire.me/jobs/heoseutelreo-maketing-inteon-nyuselregteu-ju-olhtmtmk", searchUrl: saramin("뉴셀렉트 허스텔러"), foundAt: "2026-12-18", note: "평가에 따라 3개월 연장 가능, 최대 6개월 후 정규직 전환 검토(보장 아님)" },
  { id: "m-adfiction", board: "marketing", company: "㈜애드픽션", title: "[네이버 공식파트너사] 온라인 광고대행사 마케터 AE 신입경력", role: "검색광고 AE", career: "신입·경력", type: "정규직", contract: null, start: null, location: "서울 금천구 (가산)", deadline: "2027-01-11", platform: "사람인", url: "https://freehire.me/jobs/neibeo-gongsigpateuneosa-onrain-gwanggodaehaengsa-maketeo-ae-sinibgyeongryeog-ju-aedeupigsyeon-fg3bqaxq", searchUrl: saramin("애드픽션"), foundAt: "2026-12-18", note: "" },
  { id: "m-10wol", board: "marketing", company: "(주)시월기획", title: "[삼성역] 광고대행사 영업관리 AE", role: "광고 영업관리 AE", career: "경력무관 (신입 가능)", type: "계약직", contract: null, start: null, location: "서울 강남구 (삼성역)", deadline: "2027-01-25", platform: "사람인", url: "https://freehire.me/jobs/samseongyeog-gwanggodaehaengsa-yeongeobgwanri-aecaeyong-ju-siweolgihoeg-cuu6n7io", searchUrl: saramin("시월기획"), foundAt: "2026-12-18", verify: ["계약 기간"], note: "계약직 — 계약 기간은 공고에 없음" },
  { id: "m-theprcomm", board: "marketing", company: "(주)더피알커뮤니케이션", title: "AE 및 MS 신입 및 경력", role: "홍보·광고 대행 AE", career: "신입·경력", type: "정규직", contract: null, start: null, location: "확인 필요", deadline: "2027-01-01", platform: "사람인", url: "https://freehire.me/jobs/ju-deopialkeomyunikeisyeon-ae-mic-ms-sinib-mic-gyeongryeog-mojib-ju-deopialkeomyunikeisyeon-pxsbtaiu", searchUrl: saramin("더피알커뮤니케이션"), foundAt: "2026-12-18", verify: ["근무지"], note: "홍보·광고 대행사. 전형에 인적성검사 있음" },
  { id: "m-mediatip", board: "marketing", company: "미디어팁", title: "바이럴마케터 신입&경력 (AE/퍼포먼스마케터)", role: "바이럴·퍼포먼스 AE", career: "신입·경력", type: "정규직", contract: null, start: null, location: "확인 필요", deadline: "2027-01-03", platform: "사람인", url: "https://freehire.me/jobs/midieotib-baireolmaketeo-sinib-gyeongryeogjig-caeyong-ae-peopomeonseumaketeo-midieotib-6l2urvwv", searchUrl: saramin("미디어팁"), foundAt: "2026-12-18", verify: ["고용형태", "근무지"], note: "종합광고대행사(광고플랫폼 리픽 운영)" },
  { id: "m-wscompany", board: "marketing", company: "더블유에스컴퍼니", title: "광고AE팀 온라인 광고 기획·집행 신입", role: "바이럴 광고 기획 AE", career: "신입 (졸업예정자 가능)", type: "정규직", contract: null, start: null, location: "확인 필요", deadline: "2027-01-03", platform: "사람인", url: "https://freehire.me/jobs/gwanggoaetim-onrain-gwanggo-gihoeg-jibhaeng-sinib-caeyong-deobeulyueseukeompeoni-ctdwfj3z", searchUrl: saramin("더블유에스컴퍼니"), foundAt: "2026-12-18", verify: ["고용형태", "근무지"], note: "" },
  { id: "m-goldnex", board: "marketing", company: "(주)골드넥스", title: "광고 디지털마케팅 신입 AE", role: "광고기획·SNS·콘텐츠 AE", career: "신입", type: "계약직", contract: null, start: null, location: "서울 성동구", deadline: "2027-01-01", platform: "사람인", url: "https://freehire.me/jobs/gwanggo-dijiteolmaketing-sinib-ae-mojib-ju-goldeunegseu-coarf3q4", searchUrl: saramin("골드넥스"), foundAt: "2026-12-18", verify: ["계약 기간"], note: "고용형태가 '정규직 외'로 표기" },
  { id: "m-vincent", board: "marketing", company: "(주)빈센트코스믹", title: "[빈센트코스믹] 광고기획 (AE)", role: "광고기획 AE", career: "신입·경력", type: "정규직", contract: null, start: null, location: "서울 서초구", deadline: "2027-01-31", platform: "사람인", url: "https://freehire.me/companies/ju-binsenteukoseumig", searchUrl: saramin("빈센트코스믹"), foundAt: "2026-12-18", note: "학력무관" },
  { id: "m-gluon", board: "marketing", company: "(주)글루온", title: "공식대행사 검색광고 마케터 AE", role: "검색광고 AE·광고영업", career: "신입·경력", type: "계약직", contract: null, start: null, location: "경기 화성시 외", deadline: "2027-01-05", platform: "사람인", url: "https://freehire.me/jobs/gongsigdaehaengsa-geomsaeggwanggo-maketeo-ae-ju-geulruon-2gigaj7s", searchUrl: saramin("글루온"), foundAt: "2026-12-18", verify: ["계약 기간"], note: "" },
];
