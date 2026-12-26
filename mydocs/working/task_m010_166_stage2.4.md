# Task #166 Stage 2.4 — Windows GUI 드라이버 준비

[이슈 #166](https://github.com/postmelee/alhangeul-tauri/issues/166) · [구현계획서](../plans/task_m010_166_impl.md)

## 단계 목적

[실행 51925043991](https://github.com/postmelee/alhangeul-tauri/actions/runs/51925043991/job/160541020957)에서 EdgeDriver 159가 앱의 WebView2 158.0.4370.61과 세션을 만들지 못했다. PDF 시나리오를 실행할 수 있도록 Windows 시험 환경을 맞춘다.

## 산출물과 본문 보존

- scripts/ci/prepare-webview-driver.ps1이 설치된 WebView2 버전을 조회하고 해당 버전의 Microsoft 드라이버를 받아 서명과 버전을 확인한다. [Microsoft WebView2 안내](https://learn.microsoft.com/en-us/microsoft-edge/webview2/how-to/webdriver)를 따른다.
- Windows PDF 및 설치본 검증 워크플로와 대응하는 WDIO 설정에서 검증한 경로를 사용한다. 제품 소스와 설치 파일, 검사 판정은 유지한다.

## 검증 결과

- 실패 실행의 원본 아카이브 17903261816 SHA-256 일치. 로그에서 첫 세션 생성 오류를 확인했다.
- Microsoft의 158.0.4370.61 드라이버 응답 HTTP 200. pnpm run typecheck:gui, test:automation 1425/1425와 git diff --check 통과.

## 잔여 위험과 다음 단계 영향

새 검증 환경의 실동작은 같은 서명 파일로 PDF 시험을 다시 실행해 확인한다. 이 기록은 준비 단계에 한정한다.

## 승인 기록

비게시 검증 범위로 한정한다.
