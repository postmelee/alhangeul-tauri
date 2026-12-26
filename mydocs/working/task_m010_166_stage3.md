# Task #166 Stage 3 — 안정판 및 웹 공개

[이슈 #166](https://github.com/postmelee/alhangeul-tauri/issues/166) · [구현계획서](../plans/task_m010_166_impl.md) · [공개 파일과 입력](task_m010_166_stage3.1.md)

## 단계 목적

검증한 v0.1.6 설치본과 사용자 안내, 다운로드 및 운영 업데이트 피드를 일치시킨다.

## 산출물과 본문 보존

[GitHub 안정판](https://github.com/postmelee/alhangeul-tauri/releases/tag/v0.1.6), [버전 안내](https://postmelee.github.io/alhangeul-tauri/updates/v0.1.6.html), [안정 피드](https://postmelee.github.io/alhangeul-tauri/updater/stable.json)를 공개했다.
설치 파일의 교체·재빌드 없이 승인한 후보를 사용했다. 기존 버전별 안내, 수동 설치 구분과 업데이트 공개키를 유지했다.

## 검증 결과

- [PR #169](https://github.com/postmelee/alhangeul-tauri/pull/169) 커밋 `e8521f7b`의 [필수 CI](https://github.com/postmelee/alhangeul-tauri/actions/runs/51939566297)에서 PowerShell, Node·Studio 및 종합 판정 통과. 병합본 `1051292badfc9b6d836dc3ab4c6c00ce90ddfd3c`과 트리가 같다.
- [Pages 51940237633](https://github.com/postmelee/alhangeul-tauri/actions/runs/51940237633)에서 동일한 devel SHA 확인·빌드·배포 성공. 공개 HTTP 200 응답 29/29개가 빌드와 바이트 단위로 일치했다.
- 운영 stable.json 버전 0.1.6 및 SHA-256 `f699469cf86bcc75551edcaff73240a1f39543e1931a9e459df7955b0f8a6243` 일치. 승인한 설치 파일과 3개 타깃을 연결했다.
- 배포 전과 배포 후 Chromium에서 너비 1366·390픽셀 각각 홈, 업데이트, v0.1.6 안내, 문의 페이지를 확인했다. 가로 넘침 0픽셀. Windows·Linux 전환 시 각 2개·4개의 파일 주소와 버전별 6개 주소, 기술 기록 링크 확인. 전체 화면 캡처에서 보인 바로가기는 실제 모바일 뷰포트에서 화면 밖에 위치함을 확인했다.
- git diff --check 통과.

## 잔여 위험

Windows 설치 보안 경고 및 재부팅 관련 제한은 [버전별 기록](../../docs/releases/v0.1.6.md)에 유지한다.

## 다음 단계 영향

실제 운영 피드와 두 공개 릴리스로 형식별 업데이트를 검증한다. 앱의 설치·설정·문서 결과는 Stage 4에서 판정한다.

## 승인 기록

2026-12-26의 태그부터 운영 업데이트 시험까지 일괄 승인을 적용했다.
