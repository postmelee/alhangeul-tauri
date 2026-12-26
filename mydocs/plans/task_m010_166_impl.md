# 구현계획서 — Alhangeul v0.1.6

[수행계획서](task_m010_166.md) · [#166](https://github.com/postmelee/alhangeul-tauri/issues/166) · M010

## 단계 개요

| Stage | 제목 | 주요 산출 | 검증 |
|---|---|---|---|
| 1 | 소스 준비 | #165, 제품 버전 5개 | 고정값 및 플랫폼 중립 검사 |
| 2 | 비게시 검증 | main SHA, 설치 파일과 검증 기록 | 전체 CI, 서명, 설치 |
| 3 | 공개 | Release, 안내, 피드 | 원격 재검산 |
| 4 | 사후 확인 | 운영 업데이트 결과, 최종 보고 | 같은 형식 업데이트 |

## 문서 위치 확인

| 파일 | 수행계획서상 선택 위치 | Stage 산출물 경로 | 일치 여부 | 비고 |
|---|---|---|---|---|
| 의존성 문서 | README.md, docs/ | README.md, docs/ | OK | #165 |
| 공식 기록 및 웹 | docs/releases/, site/ | docs/releases/, site/ | OK | 공개 승인 뒤 전환 |
| 작업 문서 | mydocs/ | mydocs/ | OK | 진행과 결과 |

## Stage 1 — 소스 준비

### 산출물과 변경 내용

#165의 gitlink·lock·번들·Studio 출처를 대조하고 필수 검사 통과 후 병합한다.
루트 및 desktop package.json, desktop Cargo.toml·Cargo.lock·tauri.conf.json의 제품 버전만 0.1.6으로 올린다.

### 검증

```bash
pnpm install --frozen-lockfile
pnpm run check:product-version
pnpm run check:product-boundary
pnpm run check:release-metadata
pnpm run check:rhwp-pin
pnpm run test:automation
pnpm run test:upstream
pnpm run test:studio
pnpm run build:studio
git diff --check
```

### 커밋

Task #166 Stage 1: rhwp v0.9.3 수용과 제품 버전 0.1.6 반영

## Stage 2 — 비게시 검증

### 산출물과 변경 내용

소스 PR과 devel → main PR을 순서대로 병합한다. 고정한 main에서 일반 all/full 및 updater 비게시 실행을 분리한다.
설치 파일 6종, 서명 3종, inventory와 체크섬을 대조한다. 실행 번호와 설치·기능별 결과를 단계 보고서에 기록한다.

### 검증

실행 가이드 Gate 2~3의 alhangeul-desktop.yml, check:desktop-artifacts, check:updater-artifacts를 적용한다.
동일 파일의 설치와 Linux GUI, 문서 입출력·인쇄·썸네일 증거를 구분하고 git diff --check를 실행한다.

### Windows 설치 시험의 드라이버 호환성

[PDF 실행 51925043991](https://github.com/postmelee/alhangeul-tauri/actions/runs/51925043991)에서 WebView2 158.0.4370.61과 EdgeDriver 159의 차이로 세션 생성이 실패했다.
비게시 검증 범위에서 scripts/ci와 Windows PDF·설치 시험 설정에만 런타임과 일치하는 드라이버 준비를 추가한다.
전체 의존성 체크아웃에서 시간 제한에 걸린 PDF 시험은 같은 gitlink의 공개 예제 두 개만 부분 체크아웃한다.
제품과 설치 파일을 유지하고 typecheck:gui, test:automation, 동일 파일의 Windows 시험으로 검증한다.

### 커밋

Task #166 Stage 2: v0.1.6 비게시 빌드와 검증 결과 기록

## Stage 3 — 공개

### 산출물과 변경 내용

공개 승인 후 버전 기록, 노트, 태그와 draft를 만들고 검증한 파일을 승격한다. 공개 후 사이트와 안정 피드를 갱신한다.

### 검증

pnpm run check:release-notes, test:release-notes, build:pages, check:pages와 원격 11개 파일·피드 대조, git diff --check.

### 커밋

Task #166 Stage 3: v0.1.6 공개와 안정 피드 전환

## Stage 4 — 사후 확인

### 산출물과 변경 내용

운영 업데이트 결과를 기록하고 오늘할일과 최종 보고서를 갱신한다.

### 검증

Windows MSI·NSIS와 Linux AppImage의 v0.1.5 → v0.1.6 설치·재실행 및 버전, git diff --check.

### 커밋

Task #166 Stage 4 + 최종 보고서: 운영 업데이트 결과와 검증 범위 정리

### 운영 시험 입력과 환경

기존 선택지가 0.1.4까지여서 두 공개 Release의 ID·태그·소스·파일과 실제 stable.json의 SHA-256을 0.1.6용 입력에 고정한다.
Stage 3에서 Pages 데이터와 함께 tests/gui/production-upgrade-v0.1.6-inputs.json, 버전 허용 목록과 워크플로 계약 검사를 준비한다.
제품은 다시 빌드하지 않는다. Stage 2의 예제 부분 체크아웃과 Microsoft 드라이버 검증을 활용한다.
Stage 4에서 각 격리 환경의 공개본 설치, 미저장 문서 보호, 동의, 업데이트, 설정과 문서 재열기 및 후속 업데이트 없음까지 확인한다.

## 단계 의존성 및 위험과 대응

검증이 끝난 단계마다 mydocs/working/에 보고서를 남긴다. 필수 실패 시 원인을 확인한 뒤 해당 단계부터 재개한다.
재빌드한 파일에는 이전 서명·설치 검증 결과를 사용하지 않는다.

## 승인 요청 사항

Stage 1~2는 일괄 승인 범위다. Stage 3 진입 전에는 실제 후보, 파일과 미검증 범위를 작업지시자에게 제시한다.

2026-12-26 작업지시자가 Stage 2 후보의 태그 생성, GitHub Release·Pages·안정 피드 공개 및 운영 업데이트 검증까지 승인했다.
