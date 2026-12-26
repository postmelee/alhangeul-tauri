# Task #166 Stage 2.3 — Windows 시스템 인쇄 검증 입력

[이슈 #166](https://github.com/postmelee/alhangeul-tauri/issues/166) · [구현계획서](../plans/task_m010_166_impl.md)

## 단계 목적

일반 빌드에서만 실행하는 Windows 시스템 인쇄와 Worker 검증에 정확한 설치 파일을 전달한다.

## 산출물과 본문 보존

[일반 빌드 입력](task_m010_166_ordinary.json)에 [전체 실행](https://github.com/postmelee/alhangeul-tauri/actions/runs/51909780423)의 NSIS와 MSI를 고정했다. [서명 빌드 입력](task_m010_166.json)과 공개 대상 파일은 유지한다.

## 검증 결과

- 일반 아카이브 3개의 SHA-256을 GitHub와 대조하고 check:desktop-artifacts로 Windows x64와 Linux x64·arm64의 명세 및 파일을 검증했다. Linux x64 명세는 GUI 시험에서 받은 명세와 바이트 단위로 일치했다.
- Windows 아카이브 17899759783의 SHA-256은 640454ec5efdc4e645370e68fb398e59136d6c1d53ecc6b9043f22a50dd67358이다. validateCandidate의 일반 모드 두 형식과 git diff --check를 통과했다.

## 잔여 위험과 다음 단계 영향

일반 빌드에서 관측한 인쇄 결과는 같은 소스의 추가 검증이다. 서명한 설치 파일은 별도의 설치 및 문서 시험을 거친다.

## 승인 기록

비게시 시험만 수행하며 기존 안정 피드를 유지한다.
