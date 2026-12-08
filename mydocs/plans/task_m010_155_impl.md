# Task #155 — rhwp v0.9.2 자동 동기화 호환성 복구 구현계획

[수행계획](task_m010_155.md) · [#155](https://github.com/postmelee/alhangeul-tauri/issues/155) · M010

| Stage | 산출물 | 검증 | 커밋 메시지 |
|---|---|---|---|
| 1 | `apps/studio-host/src/command/commands/file.ts`, `file.test.ts`, `upstream-boundary.test.ts`, `tests/rhwp-baseline.test.mjs`, `mydocs/working/task_m010_155_stage1.md` | `check:product-boundary`, `check:product-version`, `check:release-metadata`, `check:rhwp-pin`, `test:automation`, `test:upstream`, `test:studio`, `build:studio` | `Task #155 Stage 1 + 최종 보고서: rhwp v0.9.2 파일 명령·경계 호환성 복구` |
| 2 | `devel` PR 병합 후 `rhwp-upstream-sync.yml` 실행 및 `v0.9.2` draft 후보 PR 생성 확인 | `gh workflow run rhwp-upstream-sync.yml --ref main -f target_tag=v0.9.2 -f dry_run=false` 성공 및 후보 PR 확인 | (원격 워크플로우 검증 및 PR merge 정리) |

## 구현 상세

1. `apps/studio-host/src/command/commands/file.ts`
   - `export * from '@upstream/command/commands/file';`를 추가해 업스트림이 새로 export한 `flushDeferredPaginationBeforeExplicitOutput` 등 비오버라이드 심볼을 `v0.9.1`·`v0.9.2` 양쪽에서 그대로 전달한다.
   - 기존 `confirmSaveBeforeReplacingDocument`와 `fileCommands` 로컬 export는 그대로 유지해 Tauri 데스크톱 동작을 보존한다.
2. `apps/studio-host/src/command/commands/file.test.ts`
   - 모킹된 `@upstream/command/commands/file`의 추가 export(`flushDeferredPaginationBeforeExplicitOutput`)가 어댑터를 통해 그대로 전달되는지 검증하는 회귀 테스트를 추가한다.
3. `tests/rhwp-baseline.test.mjs`
   - 58행의 `main.ts` import 검사가 `confirmSaveBeforeReplacingDocument`와 `fileCommands`를 포함하는 named import 블록을 검증하도록 수정한다.
4. `apps/studio-host/src/core/upstream-boundary.test.ts`
   - 279-281행의 `setupPrintDocument(surface.document, wasm.fileName, printPages, surface.window)` 검사가 선택적 5번째 인수(메모 인쇄 콜백)를 허용하도록 수정한다.
