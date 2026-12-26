# Task #166 Stage 2.5 — 드라이버 버전 판정과 PDF 입력 준비 보정

[이슈 #166](https://github.com/postmelee/alhangeul-tauri/issues/166) · [구현계획서](../plans/task_m010_166_impl.md)

## 단계 목적

[Windows 인쇄 준비](https://github.com/postmelee/alhangeul-tauri/actions/runs/51926357299)에서 158.0.4370.61이 일치해도 드라이버 이름이 Microsoft Edge WebDriver로 표시돼 검사가 실패했다.
[PDF 준비](https://github.com/postmelee/alhangeul-tauri/actions/runs/51926303191)는 전체 체크아웃에서 35분을 초과했다. 두 시험 모두 해당 시나리오에 진입하지 못했다.

## 산출물과 본문 보존

- prepare-webview-driver.ps1은 MSEdgeDriver와 Microsoft Edge WebDriver를 모두 인식하고 정확한 버전과 Microsoft 서명 검사를 유지한다.
- PDF 워크플로는 checkout-pdf-fixtures.sh로 gitlink의 HWP와 HWPX 두 예제만 받아 기존 파일 해시 검사를 적용한다. 제품과 판정 기준은 유지한다.

## 검증 결과

두 이름의 일치·불일치·유사 버전 회귀 검사를 포함해 test:automation 1426건 통과. bash -n과 git diff --check 통과.

## 잔여 위험과 다음 단계 영향

변경된 설정의 실제 검증은 일반 설치본 인쇄와 서명 NSIS PDF 실행으로 분리한다. 두 실행의 원래 설치 파일을 그대로 사용한다.

## 승인 기록

비게시 검증 범위에 한정한다.
