# Task #155 Stage 1 완료 보고서 — rhwp v0.9.2 파일 명령·경계 호환성 복구

GitHub Issue: [#155](https://github.com/postmelee/alhangeul-tauri/issues/155)
마일스톤: M010

## 변경 요약

- `apps/studio-host/src/command/commands/file.ts`에 `export * from '@upstream/command/commands/file';`를 추가해 `rhwp v0.9.2`의 `flushDeferredPaginationBeforeExplicitOutput` 등 비오버라이드 업스트림 export를 `v0.9.1`·`v0.9.2` 양쪽에서 그대로 전달하도록 수정했다.
- `apps/studio-host/src/command/commands/file.test.ts`에 비오버라이드 업스트림 export 전달 회귀 테스트를 추가했다.
- `tests/rhwp-baseline.test.mjs`의 `@/command/commands/file` import 검증이 필수 심볼(`confirmSaveBeforeReplacingDocument`, `fileCommands`)을 유지하면서 추가 업스트림 export를 허용하도록 보완했다.
- `apps/studio-host/src/core/upstream-boundary.test.ts`의 `setupPrintDocument` 호출 검증이 `v0.9.2`의 선택적 5번째 인수(메모 인쇄)를 수용하도록 보완했다.

## 검증 결과

- `pnpm run check:product-boundary`: PASS
- `pnpm run check:product-version`: PASS (`0.1.4`)
- `pnpm run check:release-metadata`: PASS (`Alhangeul 0.1.4`)
- `pnpm run check:rhwp-pin`: PASS (`v0.9.1` / `981ce66b4183b13c1a3b5907e04a8969c8c42034`)
- `pnpm run test:upstream`: PASS
- `pnpm run test:studio`: PASS
- `pnpm run build:studio`: PASS
- `pnpm run test:automation`: PASS (1,425 / 1,425)
- `git diff --check`: PASS
