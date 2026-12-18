// ① Firebase 콘솔 > 프로젝트 설정 > 내 앱(웹) 에서 복사한 값을 붙여 넣으세요.
//    apiKey가 비어 있으면 Firebase 없이 이 브라우저(localStorage)에만 저장하는 모드로 동작합니다.
export const firebaseConfig = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: "",
};

// ② 편집 권한을 가질 본인 Google 계정 이메일 (firestore.rules에도 같은 값을 넣어 주세요)
export const OWNER_EMAIL = "your-email@gmail.com";
