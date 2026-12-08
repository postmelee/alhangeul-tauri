# Task #156 — Alhangeul v0.1.5 구현계획

[수행계획](task_m010_156.md) · [#156](https://github.com/postmelee/alhangeul-tauri/issues/156) · M010

| Stage | 산출물 | 검증 |
|---|---|---|
| 1 | 5개 제품 버전 `0.1.5` 상향, `docs/releases/v0.1.5.md` 초안, `devel → main` 소스 통합 PR | `check:product-version`, `check:release-metadata`, `check:rhwp-pin`, `check:product-boundary`, `test:upstream`, `test:studio`, `build:studio`, PR 필수 CI |
| 2 | exact `main` SHA 일반 전체 빌드(`mode=artifact`) + 비게시 서명 빌드(`mode=updater`, `publish_release=false`), 10개 파일 + `SHA256SUMS` 독립 검산, Linux GUI 수용 | `check:desktop-artifacts`, `check:updater-artifacts` (Minisign), `alhangeul-linux-gui.yml` |
| 3 | GitHub Release `v0.1.5` (11개 asset) draft/public read-back, `v0.1.5.notes.json`, `site/updates/v0.1.5.html`, `site/release.json`, Pages 배포 | `check:release-notes`, `test:release-notes`, `build:pages`, `check:pages`, 원격 11개 파일·Minisign 재검증, `stable.json` `cmp` 대조 |
| 4 | 운영 자동 업데이트 검증(`v0.1.4 → v0.1.5`), 최종 보고서, `README.md`/`docs/releases/README.md` 갱신, `devel → main` 동기화 및 정리 | 운영 업그레이드 실행 결과, `git diff --check`, 이슈·브랜치 정리 |
