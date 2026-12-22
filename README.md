# 스터디펄스 (StudyPulse) 홍보·영업 브리핑 웹사이트

초·중등 공부방·교습소 원장님을 대상으로 한 **진도별 [상·중·하] 일일 맞춤 학습지 1초 배정 + 스마트폰 봉인 30분 기상 고양이 타이머 + 학부모 안심 리포트** 통합 솔루션의 홍보 및 대면 영업 브리핑용 웹사이트입니다.

## 로컬 개발 서버 실행 방법

```powershell
cd C:\anti_gravity\academy_promo
npm.cmd run dev
```

실행 후 브라우저에서 `http://localhost:5173` 으로 접속합니다.

## 프로덕션 배포 빌드 및 호스팅 안내

정적 SPA(`dist/` 폴더)로 빌드되므로 별도 백엔드 서버 유지비 없이 어디든 즉시 배포할 수 있습니다.

```powershell
cd C:\anti_gravity\academy_promo
npm.cmd run build
```

- **Firebase Hosting**: 프로젝트 루트에 `firebase.json` SPA 리라이트 설정이 포함되어 있어 `npx firebase-tools deploy --only hosting`으로 즉시 배포 가능합니다.
- **Vercel / Netlify / Cloudflare Pages**: Git 저장소 연결 후 Build Command `npm run build`, Output Directory `dist` 지정 시 자동 배포됩니다.
- **무료 파일럿 신청 데이터 외부 연동**: `.env` 파일에 `VITE_LEAD_WEBHOOK_URL`을 지정하면 신청 시 해당 웹훅/API(Firebase Functions, Google Apps Script, Slack 등)로 실시간 전송되며, 로컬에서는 하단 `[접수 내역 확인 (관리자 미리보기)]`에서 바로 확인·JSON 다운로드가 가능합니다.
