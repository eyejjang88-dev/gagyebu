// ============================================================
//  여기 두 군데만 형이 직접 바꾸면 돼
// ============================================================

// 1) Firebase 콘솔 → 프로젝트 설정 → 내 앱(웹) → "SDK 설정 및 구성"에 나오는 값을
//    그대로 복사해서 아래 { } 안을 통째로 바꿔.
export const firebaseConfig = {
  apiKey: "AIzaSyClpWoxQgiQOBUvvjE6v_KyskozDhUrX5Q",
,
  authDomain: "our-gagyebu-482c0.firebaseapp.com",
  projectId: "our-gagyebu-482c0",
  storageBucket: "our-gagyebu-482c0.firebasestorage.app",
  messagingSenderId: "68681160115",
  appId: "1:68681160115:web:1b07aa4531e2c789b527c6"
};

// 2) Firebase Authentication에 만든 두 사람의 로그인 이메일.
//    a = 첫 번째 사람(형), b = 두 번째 사람(여자친구)
//    firestore.rules 파일에 넣는 이메일과 똑같아야 해.
export const USERS = {
  a: "eyejjang80@naver.com",
  b: "own4869@gmail.com"
};


{
  apiKey: "AIzaSyClpWoxQgiQOBUvvjE6v_KyskozDhUrX5Q",
  authDomain: "our-gagyebu-482c0.firebaseapp.com",
  projectId: "our-gagyebu-482c0",
  storageBucket: "our-gagyebu-482c0.firebasestorage.app",
  messagingSenderId: "68681160115",
  appId: "1:68681160115:web:1b07aa4531e2c789b527c6"
};
