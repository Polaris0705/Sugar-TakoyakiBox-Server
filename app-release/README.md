# PC 앱 자동 업데이트

- 12-27c 앱(본체 shell 1)부터 로비에서 새 화면 판을 받아 적용한다. 화면(out/renderer)만 바뀌고 본체(out/main, preload)는 app.asar 를 직접 깔아야 한다.
- 새 판 만들기: `node app-release/release_app.mjs <renderer 폴더> app-release/base-12-27c.json <app-sign.pem> webdist <판> <번호> "<메모>"`
  - 판은 buildTag.js 의 BUILD 와 같아야 하고, 번호(YYYYMMDDnn)는 늘 이전보다 커야 한다.
  - 결과는 webdist/app-update 에 생긴다. 커밋해서 배포하면 앱들이 받아 간다.
- 서명 열쇠(app-sign.pem)는 저장소에 넣지 않는다. 방장이 보관한다. 잃어버리면 새 열쇠를 넣은 app.asar 를 모두에게 다시 깔아야 한다.
