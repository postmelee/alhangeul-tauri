# Task #166 최종 보고서 — Alhangeul v0.1.6

## 작업 요약

[M010 이슈 #166](https://github.com/postmelee/alhangeul-tauri/issues/166)에서 4단계에 걸쳐 [rhwp v0.9.3](https://github.com/edwardkim/rhwp/releases/tag/v0.9.3)을 반영한 [Alhangeul v0.1.6](https://github.com/postmelee/alhangeul-tauri/releases/tag/v0.1.6)을 공개했다.
안정 업데이트 3종 모두 공개 v0.1.5에서 설치 및 새 버전 실행을 통과했다.

## 변경 파일 목록과 영향 범위

| 경로 | 변경 | 영향 |
|---|---|---|
| third_party/rhwp, rhwp-core.lock, apps, crates, package.json | [#165](https://github.com/postmelee/alhangeul-tauri/pull/165)와 [#167](https://github.com/postmelee/alhangeul-tauri/pull/167)을 [#168](https://github.com/postmelee/alhangeul-tauri/pull/168)에서 통합 | Rust·WASM·Studio 및 버전 |
| .github/workflows, scripts/ci, scripts/updater, tests | 검증용 Windows 드라이버·예제 준비, 공개 버전 쌍과 피드 고정 | 설치 및 업데이트 시험 |
| site, README.md, docs/releases | [#169](https://github.com/postmelee/alhangeul-tauri/pull/169)에서 다운로드·안내·안정 피드 준비 | 사용자 및 유지보수자 |

## 문서 위치 검증

[수행계획서](../plans/task_m010_166.md)의 선택에 따라 의존성 안내는 루트 README와 docs, [공개 기록](../../docs/releases/v0.1.6.md)과 원문은 docs/releases, 사용자 웹 안내는 site/updates, 내부 작업 기록은 mydocs에 두었다. 모두 일치한다.

## 변경 전·후 정량 비교

| 지표 | 변경 전 | 변경 후 |
|---|---|---|
| 제품 / rhwp | v0.1.5 / v0.9.2 | v0.1.6 / v0.9.3 |
| 공개 파일 / 설치 형식 / 업데이터 대상 | 11 / 6 / 3 | 11 / 6 / 3 |
| Pages 소스 파일 | 24 | 25 |
| 이번 버전 쌍의 운영 시험 통과 | 0 | 3 |

## 검증 결과

| 수용 기준 | 결과 및 근거 |
|---|---|
| [Stage 1](../working/task_m010_166_stage1.md) 의존성 일치 | OK. upstream 39건·Studio 296건 및 번들 빌드 통과 |
| [Stage 2](../working/task_m010_166_stage2.md) 파일 수용 | OK. 설치 6종, 편집·저장·재열기, PDF·인쇄, 표준 사용자 썸네일, Minisign 3종. 별도 제한은 아래에 기록 |
| [Stage 3](../working/task_m010_166_stage3.md) 공개 | OK. 공개 파일 11개·업데이터 서명·본문 재검산, 웹 29개 일치 및 두 화면 너비 확인 |
| [Stage 4](../working/task_m010_166_stage4.md) 운영 업데이트 | OK. NSIS·MSI·AppImage 3종의 실제 업데이트 및 설정·문서 검증 통과 |

## 잔여 위험과 후속 작업

- Windows Authenticode 미서명으로 일부 설치 환경에서 차단될 수 있다. [#133](https://github.com/postmelee/alhangeul-tauri/issues/133)과 [#135](https://github.com/postmelee/alhangeul-tauri/issues/135)에서 추적한다.
- 별도 호스팅 환경의 NSIS 셸 활성화 실패, Explorer 화면과 일반 MSI 강제 재설치 후 재부팅 상태 미확인은 남는다. 이번 운영 MSI 업데이트는 통과했다.
- 가상 인쇄로 확인했다. Linux CUPS 결과의 Poppler Type 3 경고가 있었고 표본에서는 한글을 판독했다. 물리 프린터는 검증하지 않았다.

## 작업지시자 승인 기록

비게시 검증과 PR 병합까지 일괄 승인 후, 2026-12-26에 같은 후보로 태그·GitHub Release·Pages·안정 피드 공개 및 운영 업데이트 검증을 승인받았다. 제품 태그는 `0c63d9f79e4ee931c5517c20ad6e72671bad8eb7`에 유지한다.
