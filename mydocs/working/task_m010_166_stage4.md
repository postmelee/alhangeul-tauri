# Task #166 Stage 4 — 공개 설치본의 운영 업데이트

[이슈 #166](https://github.com/postmelee/alhangeul-tauri/issues/166) · [구현계획서](../plans/task_m010_166_impl.md) · [Stage 3](task_m010_166_stage3.md)

## 단계 목적

운영 피드에서 기존 v0.1.5 사용자가 설치 형식을 유지하면서 v0.1.6으로 업데이트할 수 있는지 확인한다.

## 산출물 및 본문 보존

[검증 입력](../../tests/gui/production-upgrade-v0.1.6-inputs.json)에서 v0.1.5의 Release ID 474242979, v0.1.6의 ID 498320457과 원본 태그, 소스, 파일 메타데이터를 고정했다. 두 버전의 공개본과 운영 설정을 변경하지 않았다.

## 검증 결과

[실행 51940338535](https://github.com/postmelee/alhangeul-tauri/actions/runs/51940338535)에서 devel `1051292badfc9b6d836dc3ab4c6c00ce90ddfd3c`를 고정하고 production-upgrade-check, all, 0.1.6, publish_release=false로 시험했다. 세 작업 모두 성공했다.

| 형식 | 환경 | 설치와 재실행 확인 |
|---|---|---|
| NSIS | Windows Server 2025 x64 | 설치 인계·실행 파일 버전·HWP/HWPX 연결과 기본 앱 보존, 제거 및 정책 복원 통과 |
| MSI | 별도 Windows Server 2025 x64 | 설치 인계·실행 파일 버전·HWP/HWPX 연결과 기본 앱 보존, 제거 및 정책 복원 통과 |
| AppImage | Ubuntu 22.04 x64, FUSE | 앱 재시작과 새 프로세스 확인, 교체된 파일이 공개본 SHA-256 `f80b897190fc4bbcadc1e111211d76e7be9e5ab3e05cfff449682f754de8e730`과 일치 |

세 환경에서 두 버전의 서명 검증과 운영 피드 해시 일치를 확인했다. 시작 시 자동 확인과 수동 확인, 미저장 문서 차단, 사용자 동의와 설치를 거쳤다.
새 세션에서 Alhangeul 0.1.6, 설정 유지, HWP 6쪽과 HWPX 10쪽의 캔버스와 원본 보존, 업데이트 없음(idle)을 확인했다.
각 ZIP 해시를 대조하고 validateMetadata, validateApply, validateVerify 및 Windows의 validateWindowsInstallation으로 기록을 재검증했다.

| 실행 증거 | ID | ZIP SHA-256 | 만료 UTC |
|---|---|---|---|
| production-upgrade-windows-msi-51940338535 | 17909218405 | `913f5cd00ca7b78a7ef16b96be418696c2b6809a1309fa73ecacc6322769b72d` | 2027-01-09T11:26:35Z |
| production-upgrade-windows-nsis-51940338535 | 17908733087 | `16a6cc6eb1b600a556ec54fd91c3d30dbe25090d7ec7e2e04a6962c7e189bb5e` | 2027-01-09T11:26:54Z |
| production-upgrade-linux-appimage-51940338535 | 17908644556 | `21081ffbf1232a0c9df023abb5b4b11d896ebcd3d1be7c1c96770e38f09dde47` | 2027-01-09T11:24:49Z |

## 잔여 위험

같은 설치 형식의 운영 업데이트를 시험했다. DEB·RPM은 수동 설치 대상이다. [Stage 2](task_m010_166_stage2.md)의 설치 환경 제한은 유지한다.

## 다음 단계 영향 및 승인 기록

작업지시자가 승인한 운영 검증까지 통과했다. 최종 기록 병합 뒤에도 제품 태그와 공개 파일을 유지한다.
