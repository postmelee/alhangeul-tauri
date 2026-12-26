# Task #166 Stage 2.1 — Linux 수동 설치 파일 검증 입력

[이슈 #166](https://github.com/postmelee/alhangeul-tauri/issues/166) · [구현계획서](../plans/task_m010_166_impl.md)

## 단계 목적

[버전 변경 #167](https://github.com/postmelee/alhangeul-tauri/pull/167)과 [소스 통합 #168](https://github.com/postmelee/alhangeul-tauri/pull/168)을 거친 main 커밋 0c63d9f79e4ee931c5517c20ad6e72671bad8eb7에서 나온 파일을 다시 빌드하지 않고 설치 시험에 전달한다.

## 산출물과 본문 보존

[설치 검증 입력](task_m010_166.json)에 RPM x64와 DEB arm64의 실행·아카이브·파일 식별자를 고정한다. 제품과 기존 공개 데이터를 유지한다.

## 검증 결과

- [일반 전체 실행](https://github.com/postmelee/alhangeul-tauri/actions/runs/51909780423)에서 세 플랫폼의 core와 패키지, Windows 설치 계약 및 종합 판정 통과.
- [Ubuntu x64 GUI](https://github.com/postmelee/alhangeul-tauri/actions/runs/51920431093)에서 아카이브 17899821372의 명세와 DEB 설치, 문서 작업, PDF, 시스템 인쇄와 썸네일 등 14개 단계 성공. nativePrint와 webdriver 모두 종료 0. DEB SHA-256은 ea85bdd5598679fb7a2386f159f97c4d091e2c118037a0c11150f46a650e4bc5.
- RPM은 위 GUI 실행에서 검증한 명세를 사용했다. arm64 DEB는 아카이브 17899555352의 SHA-256을 확인했다. 추출 경로의 대소문자 차이를 보존해 check:desktop-artifacts를 통과했다. validateCandidate 두 형식과 git diff --check 통과.

## 잔여 위험과 다음 단계 영향

일반 MSI 설치는 통과했지만 강제 재설치는 3010으로 재부팅 후 상태가 미확인이다. NSIS 표준 사용자 문서 비트맵 12개와 대조군 4개는 성공했다. 별도 호스팅 셸 활성화 실패와 Explorer 화면 미확인 제한은 남는다.
두 Linux 파일의 실제 설치와 서명 파일 검증은 별도로 확인한다.

## 승인 기록

비게시 검증 범위에서 설치 시험을 진행한다. 공개 승인은 대기한다.
