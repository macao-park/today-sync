# today-sync
## 폰·PC 연동
Firebase(이메일 로그인 + Firestore `users/{uid}`). `cloud.js`는 `cloud.src.js`를 esbuild로 묶은 파일이고, 동기화 규칙은 `sync.js`에 있다.

## 마을(친구)
`village.js`. Firestore 보안 규칙은 `firestore.rules`를 콘솔의 Firestore → 규칙에 붙여넣고 게시한다.
