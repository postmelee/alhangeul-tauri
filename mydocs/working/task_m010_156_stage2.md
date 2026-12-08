# Task #156 Stage 2 — main exact SHA 전체 빌드·서명 빌드 및 파일 검산

GitHub Issue: [#156](https://github.com/postmelee/alhangeul-tauri/issues/156)
구현계획서: [task_m010_156_impl.md](../plans/task_m010_156_impl.md)

## 단계 목적

`main` exact SHA `772ec17ff4b425b4bc85e390ee26aa1600d790db`(PR [#160](https://github.com/postmelee/alhangeul-tauri/pull/160))에서 일반 전체 빌드(`mode=artifact`, `all/full`)와 비게시 서명 빌드(`mode=updater`, `publish_release=false`)를 완료하고, Linux x64 DEB GUI 수용 및 공개할 10개 파일 + `SHA256SUMS`의 독립 검산(SHA-256·크기·Minisign)을 마친다.

## 검증 결과

- **일반 전체 빌드 (`mode=artifact`, `all/full`)**: [run 48118850714](https://github.com/postmelee/alhangeul-tauri/actions/runs/48118850714) — **PASS**
  - Fast Node/Studio·PowerShell 계약, Windows x64·Linux x64·Linux arm64 빌드 및 Core 3종, `NSIS standard user thumbnails and lifecycle`, `Installer contract nsis/msi/msi-forced-reinstall` 전체 통과
  - `alhangeul-desktop-linux-x64` (ID `16200522560`, digest `sha256:c1e8ecd7cc7a25ac9d3600ef3327cd8fc214a8e1d1fb31da5fa481d757d5ab10`)
  - `alhangeul-desktop-linux-arm64` (ID `16196249602`, digest `sha256:0b75fedc80071c1891420a03c3fdfa4b3870f4aab708dd7cdbbf4065e81f06b4`)
- **비게시 서명 빌드 (`mode=updater`, `publish_release=false`)**: [run 48118856856](https://github.com/postmelee/alhangeul-tauri/actions/runs/48118856856) — **PASS** (`release` 환경 승인 완료)
  - `alhangeul-updater-windows-x64` (ID `16207887349`, digest `sha256:4ed703a3cd62af59cda30508ff6e1eb89cd735b4beb6aaf82e038419aba92f8c`)
  - `alhangeul-updater-linux-x64` (ID `16202830922`, digest `sha256:4e6b560a0c35f90a0881036a82293557ab96e170c9e2d59ed42391dbf71cc6e1`)
  - `alhangeul-updater-release-inventory` (ID `16207937577`, digest `sha256:3843716d9ce152f28f50d4ad9680c9b5115e11062512b0909661f1cd75e8127f`)
- **Linux x64 DEB GUI 수용 (`scope=full`)**: [run 48133618752](https://github.com/postmelee/alhangeul-tauri/actions/runs/48133618752) — **PASS**
- **독립 검산**:
  - `pnpm run check:desktop-artifacts` (`linux-x64`, `linux-arm64`): PASS
  - `pnpm run check:updater-artifacts` (공개키 fingerprint `9f86f804067eff359cd32707137dfaaea8710450985dda86b0392da5db63b8f8` 기준 Minisign 3종 검증): PASS
  - `SHA256SUMS` (10개 파일): SHA-256 `8188a1447c74d428ad3fea5ad0f890262798ee1d6f59c64af4213d319801c1ab`
  - annotated tag `v0.1.5`: `38bf2c33ac07e6363b070a4d6bd3cdc3c61a86e7` → peeled commit `772ec17ff4b425b4bc85e390ee26aa1600d790db`
  - draft GitHub Release 생성 완료 (`RE_kwDOTc_VEs4cRF-j`, ID `474242979`), 원격 VM 프록시의 `uploads.github.com` 401 제한으로 asset 11개 업로드 대기 중

## 검증된 설치 파일 6종

| 파일명 | 크기(bytes) | SHA-256 | 출처 run |
|---|---|---|---|
| `Alhangeul_0.1.5_x64-setup.exe` | 81450313 | `56d2415def5d89cb5388e05fe15dc3b78beb9cc3fab56e171114609d7a8d016f` | `48118856856` |
| `Alhangeul_0.1.5_x64_en-US.msi` | 95051776 | `b78d3627f7a8fa09d1294fdf806da9c3f0faa46a7ad349e0603388fb66c9a453` | `48118856856` |
| `Alhangeul_0.1.5_amd64.AppImage` | 156641784 | `02501c2d2ed1af5c445c0514f690d5516d6e770535d283712fe4babe9ed629fd` | `48118856856` |
| `Alhangeul_0.1.5_amd64.deb` | 100321886 | `d4e499d1bbb863d60eb2a1ca4cbf2aad1f4525ec39871c83c393e8755732f173` | `48118850714` |
| `Alhangeul-0.1.5-1.x86_64.rpm` | 100318880 | `80c2a62d16b141e3c191a0616a63895aacc29808e94804a2d1fd44a5a61c1641` | `48118850714` |
| `Alhangeul_0.1.5_arm64.deb` | 99212658 | `3d3448ae99671523a2c65a8f8c3775e16c9b58b5e6fda6b4dc2d093428986ef4` | `48118850714` |
