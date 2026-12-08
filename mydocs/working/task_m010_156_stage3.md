# Task #156 Stage 3 — GitHub Release v0.1.5 공개, 원격 검산 및 Pages·안정 피드 준비

GitHub Issue: [#156](https://github.com/postmelee/alhangeul-tauri/issues/156)
구현계획서: [task_m010_156_impl.md](../plans/task_m010_156_impl.md)

## 단계 목적

검증된 동일 바이트 11개 파일로 GitHub stable Release `v0.1.5`를 공개·원격 재검산하고, `site/release.json`·`docs/releases/v0.1.5.notes.json`·`site/updates/v0.1.5.html`·`site/updates/index.html`을 정렬해 Pages 및 안정 업데이트 피드 배포를 완료한다.

## 산출물

- GitHub stable Release `v0.1.5`: ID `474242979`, 공개 시각 `2026-12-08T21:35:14Z` (`2026-12-09 06:35:14 KST`), asset 11개
- [Alhangeul Release Promote 48166210141](https://github.com/postmelee/alhangeul-tauri/actions/runs/48166210141): `release` 환경 승인 후 11개 asset 검증·업로드 통과
- `docs/releases/v0.1.5.notes.json`, `docs/releases/v0.1.5.md`, `docs/releases/README.md`, `README.md`
- `site/release.json`, `site/updates/v0.1.5.html`, `site/updates/index.html`, `tests/pages.test.mjs`

## 검증 결과

- Draft → stable/latest 공개 전환 후 공개 주소에서 11개 파일 전체를 다시 내려받아 검산:
  - `SHA256SUMS` SHA-256: `8188a1447c74d428ad3fea5ad0f890262798ee1d6f59c64af4213d319801c1ab` (10/10 OK)
  - `pnpm run check:updater-artifacts` (Minisign 3종 공개키 검증): PASS
  - 최종 공개 Release 본문 SHA-256: `a00ab3657eedef47eaf0ccccc19659889448751cb41847f2d3b48a640bb8cde7`
- Gate 5 로컬 검증:
  - `pnpm run check:release-notes`: PASS (5 documents)
  - `pnpm run test:release-notes`: PASS
  - `pnpm run build:pages` & `pnpm run check:pages`: PASS (`_site/updater/stable.json` SHA-256: `fea691c115119ce8877624b3e3e325e48a978855c407e567ef1475b7fdee5ae9`)
  - `node --test tests/updater-release.test.mjs tests/pages.test.mjs tests/actions-workflows.test.mjs`: PASS (152/152)
  - `git diff --check`: PASS
