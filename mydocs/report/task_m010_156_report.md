# Task #156 최종 보고서 — Alhangeul v0.1.5

GitHub Issue: [#156](https://github.com/postmelee/alhangeul-tauri/issues/156)
마일스톤: M010

## 작업 요약

- 대상 이슈: #156 (선행 호환성 복구 #155 완료)
- 마일스톤: M010
- 단계 수: 3 (Stage 1 버전 상향·`main` 소스 통합, Stage 2 전체 빌드·서명·검산 및 승격 워크플로우 추가, Stage 3 GitHub Release `v0.1.5` 공개·원격 검산 및 Pages·안정 피드 전환)
- 작업 목적: 업스트림 `edwardkim/rhwp` `v0.9.2`(`c5208776a4d6c53eb228ad240a5253f79934eb19`)를 수용하고 Windows·Linux용 Alhangeul `v0.1.5`(exact `main` source `772ec17ff4b425b4bc85e390ee26aa1600d790db`)를 안정 채널로 공개했다.

## 변경 파일 목록과 영향 범위

| 경로 | 변경 요약 | 영향 범위 |
|---|---|---|
| `third_party/rhwp`, `apps/studio-host`, `apps/desktop`, `crates/`, `rhwp-core.lock` | `rhwp v0.9.2` 고정(#158) 및 제품 버전 `0.1.5` 상향(#159) | Windows·Linux 편집기·썸네일러·설치 파일 |
| `.github/workflows/alhangeul-release-promote.yml`, `tests/actions-workflows.test.mjs` | 검증된 동일 바이트 11개 asset을 `release` 환경 승인 하에 Draft Release로 승격하는 워크플로우 추가(#161) | 릴리즈 자동화 |
| `docs/releases/v0.1.5.md`, `v0.1.5.notes.json`, `docs/releases/README.md`, `README.md` | `v0.1.5` 공개 기록·원문·인덱스 갱신 | 사용자·유지보수자 안내 |
| `site/release.json`, `site/updates/v0.1.5.html`, `site/updates/index.html`, `tests/pages.test.mjs` | `v0.1.5` 다운로드 6종 및 안정 업데이트 피드 전환 | 공개 웹사이트 및 자동 업데이터 |
| `mydocs/plans/`, `mydocs/working/`, `mydocs/report/`, `mydocs/orders/` | 계획·단계·최종 보고서 및 오늘할일 | 작업 추적 |

## 문서 위치 검증

| 파일 | 계획된 위치 | 실제 위치 | 결과 | 근거 |
|---|---|---|---|---|
| 공식 릴리즈 기록·원문 | `docs/releases/`, `README.md` | 동일 | OK | `DESKTOP_RELEASE.md` 및 `docs/releases/README.md` 정책 준수 |
| 공개 웹·피드 입력 | `site/` | 동일 | OK | `build:pages` / `check:pages` 계약 준수 |
| 계획·보고서·오늘할일 | `mydocs/` 승인 폴더 | 동일 | OK | M010 파일명 규칙 준수 |

## 변경 전·후 정량 비교

| 지표 | 변경 전 | 변경 후 |
|---|---|---|
| 최신 안정 버전 | `v0.1.4` | `v0.1.5` |
| 포함 `rhwp` | `v0.9.1` (`981ce66b...`) | `v0.9.2` (`c5208776...`) |
| 공개 Release asset | 11개 (`v0.1.4`) | 11개 (`v0.1.5`, ID `474242979`) |
| Pages 소스 계약 테스트 | 23 files | 24 files (`v0.1.5.html` 포함), 152/152 통과 |

## 검증 결과

| 수용 기준 | 결과 |
|---|---|
| `rhwp v0.9.2` pin 및 제품 버전 `0.1.5` 정합성 | OK — PR #158([48114446750](https://github.com/postmelee/alhangeul-tauri/actions/runs/48114446750)), PR #159([48117583452](https://github.com/postmelee/alhangeul-tauri/actions/runs/48117583452)), PR #160(`772ec17ff4b425b4bc85e390ee26aa1600d790db`) |
| Windows x64·Linux x64/arm64 일반 전체 빌드 및 설치 계약 | OK — [run 48118850714](https://github.com/postmelee/alhangeul-tauri/actions/runs/48118850714) 전체 통과 |
| 비게시 서명 빌드(`release` 환경 승인) 및 Minisign 검증 | OK — [run 48118856856](https://github.com/postmelee/alhangeul-tauri/actions/runs/48118856856) 및 `check:updater-artifacts` 3/3 통과 |
| Linux x64 DEB GUI 전체 수용 | OK — [run 48133618752](https://github.com/postmelee/alhangeul-tauri/actions/runs/48133618752) 통과 |
| GitHub Release `v0.1.5` 게시 및 원격 read-back | OK — [promote 48166210141](https://github.com/postmelee/alhangeul-tauri/actions/runs/48166210141), Release `474242979`(`2026-12-08T21:35:14Z`), 11개 파일·`SHA256SUMS`·Minisign 3종 재검증 통과 |
| Pages 데이터·안정 피드 검증 | OK — `check:release-notes`, `test:release-notes`, `build:pages`, `check:pages`, 152/152 테스트 통과 (`stable.json` SHA-256 `fea691c115119ce8877624b3e3e325e48a978855c407e567ef1475b7fdee5ae9`), PR 병합 직후 `pages.yml` 배포 및 원격 `cmp` 대조 수행 |

### 단계별 검증 결과

- Stage 1: [task_m010_156_stage1.md](../working/task_m010_156_stage1.md) — `0.1.5` 버전 상향 및 `main` 소스 통합
- Stage 2: [task_m010_156_stage2.md](../working/task_m010_156_stage2.md) — 일반 전체 빌드·비게시 서명 빌드·Linux GUI 수용·독립 검산 및 승격 워크플로우 추가
- Stage 3: [task_m010_156_stage3.md](../working/task_m010_156_stage3.md) — GitHub Release `v0.1.5` 공개·원격 검산 및 Pages·안정 피드 전환

## 잔여 위험과 후속 작업

### 잔여 위험

- Windows 설치 파일(EXE·MSI)은 Authenticode `NotSigned` 상태를 유지한다(#133, #135에서 지속 추적).
- 실제 기존 공개 `v0.1.4` 설치본에서 `v0.1.5`로의 운영 자동 업데이트(NSIS·MSI·AppImage) E2E는 Pages 배포 완료 후 필요 시 별도 실행으로 추가 확인할 수 있다.

### 후속 작업 후보

- Windows 코드 서명 도입 및 Smart App Control 대응: [#133](https://github.com/postmelee/alhangeul-tauri/issues/133), [#135](https://github.com/postmelee/alhangeul-tauri/issues/135)

## 작업지시자 승인 기록

- 작업지시자가 별도 승인 요청 없이 `rhwp v0.9.2` 동기화 복구부터 `v0.1.5` 릴리즈 및 승격 워크플로우 추가까지 일괄 진행을 승인함.
