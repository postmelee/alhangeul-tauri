# Task #166 Stage 3.1 — GitHub 공개와 Pages 배포 입력

[이슈 #166](https://github.com/postmelee/alhangeul-tauri/issues/166) · [구현계획서](../plans/task_m010_166_impl.md) · [검증 후보](task_m010_166_stage2.md)

## 단계 목적

작업지시자가 2026-12-26에 승인한 v0.1.6 후보를 그대로 공개하고 안정 피드와 운영 시험 입력을 고정한다.

## 산출물 및 본문 보존

- postmelee 계정이 고정한 태그·Release와 사용자 본문 해시는 [버전 기록](../../docs/releases/v0.1.6.md)에 남겼다. 공개 상태와 공개 시각 두 줄만 갱신했다.
- [운영 검증 입력](../../tests/gui/production-upgrade-v0.1.6-inputs.json)에 v0.1.5·v0.1.6의 태그, 소스, Release ID, 양쪽 파일 11개씩의 ID·해시·크기·주소를 고정했다.
- site/release.json과 버전 안내, 인덱스, README를 갱신했다. 기존 공개 버전의 안내와 제품 소스를 유지했다.
- 운영 시험은 기존 버전 선택을 보존하고 0.1.6을 추가했다. 고정한 예제 두 개와 Windows 드라이버 준비 절차를 적용한다.

## 검증 결과

- [승격 실행](https://github.com/postmelee/alhangeul-tauri/actions/runs/51938649940)의 release 환경을 승인하고 일반·서명 실행의 파일을 승격했다. 초안 및 공개 후 각 11개 원격 파일의 SHA-256·크기·ID, 설치 명세, Minisign 3종 및 태그의 최종 커밋이 일치했다.
- 최종 본문을 다시 읽어 SHA-256·게시 시각·파일 목록을 확인했다. 연결한 PR 7개와 이슈 3개의 제목과 상태가 일치했다.
- pnpm run check:release-notes 6개, test:release-notes 124건, typecheck:gui, test:automation 1427건, Pages·업데이터·워크플로 지정 검사 152건 통과.
- build:pages와 check:pages에서 소스 25개 및 출력 29개 통과. 생성한 stable.json SHA-256은 `f699469cf86bcc75551edcaff73240a1f39543e1931a9e459df7955b0f8a6243`이다. git diff --check 통과.

## 잔여 위험과 다음 단계 영향

PR 병합 후 devel 커밋을 고정하여 Pages 배포와 실제 HTTP 대조를 수행한다. 실제 v0.1.5 설치본 세 형식의 업데이트 시험은 공개 피드 확인 뒤 진행한다.

## 승인 기록

태그부터 운영 업데이트 검증까지 작업지시자가 승인했다.
