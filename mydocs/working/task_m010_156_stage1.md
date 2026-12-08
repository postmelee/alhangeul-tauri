# Task #156 Stage 1 — Alhangeul v0.1.5 버전 상향과 소스 준비

GitHub Issue: [#156](https://github.com/postmelee/alhangeul-tauri/issues/156)
구현계획서: [task_m010_156_impl.md](../plans/task_m010_156_impl.md)

## 단계 목적

`rhwp v0.9.2`(`c5208776a4d6c53eb228ad240a5253f79934eb19`)가 반영된 `devel`(`d6812bc2f4defad19b4cd8e1bbeda47876d02c64`)에서 제품 버전을 `0.1.5`로 상향하고, `docs/releases/v0.1.5.md` 초안을 준비해 `devel → main` 릴리즈 소스 통합으로 넘긴다.

## 산출물

- 5개 제품 버전 표면(`package.json`, `apps/desktop/package.json`, `apps/desktop/src-tauri/Cargo.toml`, `apps/desktop/src-tauri/tauri.conf.json`, `apps/desktop/src-tauri/Cargo.lock`): `0.1.4` → `0.1.5`
- `docs/releases/v0.1.5.md`: 준비 중 릴리즈 기록 초안
- `mydocs/plans/task_m010_156.md`, `mydocs/plans/task_m010_156_impl.md`, `mydocs/orders/20261208.md`

## 검증 결과

- `pnpm run check:product-boundary`: PASS
- `pnpm run check:product-version`: PASS (`0.1.5` — 5개 표면 일치)
- `pnpm run check:release-metadata`: PASS (`Alhangeul 0.1.5`)
- `pnpm run check:rhwp-pin`: PASS (`v0.9.2` / `c5208776a4d6c53eb228ad240a5253f79934eb19`)
- `pnpm run test:upstream`: PASS
- `pnpm run test:studio`: PASS (44 test files, 296/296 tests)
- `pnpm run build:studio`: PASS (`tsc && vite build`, 421 modules)
- `git diff --check`: PASS
