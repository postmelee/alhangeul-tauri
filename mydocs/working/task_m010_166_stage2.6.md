# Task #166 Stage 2.6 — Windows PDF 예제 경로 전달

[이슈 #166](https://github.com/postmelee/alhangeul-tauri/issues/166) · [구현계획서](../plans/task_m010_166_impl.md)

## 단계 목적

[51935975507](https://github.com/postmelee/alhangeul-tauri/actions/runs/51935975507)에서 올바른 커밋으로 전환한 직후 예제 준비가 종료됐다. 입력 경로를 Windows에서도 그대로 전달한다.

## 산출물과 본문 보존

checkout-pdf-fixtures.sh에서 Git Bash의 절대 경로 자동 변환 가능성을 배제하도록 sparse-checkout 패턴을 표준 입력으로 전달한다. 누락 시 경로와 설정을 출력한다.

## 검증 결과

git ls-tree로 고정한 커밋의 두 경로와 blob을 확인했다. bash -n 및 git diff --check 통과.

## 잔여 위험과 다음 단계 영향

실제 예제 해시 및 동작 확인은 동일한 서명 NSIS로 재실행한다. 인쇄 실행은 독립적으로 유지한다.

## 승인 기록

Stage 2 비게시 검증 범위에 한정한다.
