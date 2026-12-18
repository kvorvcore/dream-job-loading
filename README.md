# 채용공고 대시보드 (macOS Finder 스타일)

뷰티 / 마케팅·광고 두 보드로 나눠 채용공고를 마감 임박순으로 보는 개인 대시보드입니다.
GitHub Pages로 배포하고 Firebase(Firestore + Google 로그인)에 데이터를 저장합니다.

## 파일 구성
| 파일 | 역할 |
|---|---|
| `index.html` | 화면 구조 + 스타일 |
| `app.js` | 정렬·필터·상세 패널·추가/편집·Firebase 연동 |
| `data.js` | 처음 불러올 공고 목록 (2026-12-18 수집) |
| `firebase-config.js` | Firebase 키 + 본인 이메일 입력 |
| `firestore.rules` | Firestore 보안 규칙 (읽기: 누구나 / 쓰기: 본인만) |

## 1. 먼저 로컬에서 보기
`firebase-config.js`의 `apiKey`가 비어 있으면 **로컬 모드**(브라우저 localStorage 저장)로 바로 동작합니다.
ES 모듈을 쓰므로 파일을 더블클릭하지 말고 간단한 서버로 여세요.
```bash
cd job-dashboard
python3 -m http.server 8000
# → http://localhost:8000
```

## 2. Firebase 설정
1. Firebase 콘솔에서 프로젝트 생성(예: `job-dashboard-2027`) → **웹 앱 추가** → 나오는 `firebaseConfig` 값을 `firebase-config.js`에 붙여넣기
2. `OWNER_EMAIL`에 본인 Google 계정 이메일 입력
3. **Firestore Database** 만들기(프로덕션 모드) → **규칙** 탭에 `firestore.rules` 내용을 붙여넣고 이메일을 본인 것으로 바꾼 뒤 게시
4. **Authentication → 로그인 방법 → Google** 사용 설정
5. **Authentication → 설정 → 승인된 도메인**에 `kvorvcore.github.io` 추가

처음 본인 계정으로 로그인하면 `data.js`의 공고가 Firestore에 자동으로 채워집니다.

## 3. GitHub Pages 배포
1. 새 저장소 생성(예: `dream-job-loading`) → 이 폴더 파일 전부 업로드
2. Settings → Pages → Source: `Deploy from a branch`, Branch: `main` / `(root)` → Save
3. 1~2분 뒤 `https://kvorvcore.github.io/job-dashboard/` 접속

## 사용법
- **사이드바**: 뷰티 / 마케팅·광고 보드 전환, 스마트 폴더(7일 이내 마감·관심·지원 예정·지원 완료·지난 공고), 출처 태그별 보기
- **정렬**: 기본 마감 임박순. 목록 보기에서 `서류 마감` 머리글을 누르면 오름/내림 전환
- **공고 열기**: 파란 버튼 = 공고 원문, 돋보기 = 사람인/잡코리아 검색 결과
- **행 클릭**: 오른쪽 정보 패널(지원 상태, 메모, 편집/삭제). 더블클릭 또는 Enter = 공고 열기
- **단축키**: ↑↓ 이동, ⌘F 검색, Esc 닫기
- 마감일이 지난 공고는 자동으로 `지난 공고` 폴더로 이동합니다 (한국 시간 기준).

## 알아둘 점
- 규칙상 **읽기는 공개**입니다. 메모에 개인적인 내용을 쓰지 않거나, 비공개로 하려면 `allow read`도 본인 이메일로 제한하세요.
- `data.js`를 새로 받으면 사이드바 아래 **기본 공고 병합**을 눌러 없는 공고만 추가할 수 있습니다.
- 공고 정보는 수집 시점 기준입니다. 조기 마감·변경이 잦으니 지원 전 원문을 꼭 확인하세요.
