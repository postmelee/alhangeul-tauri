import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const repoRoot = dirname(dirname(fileURLToPath(import.meta.url)));
const workflowRoot = join(repoRoot, '.github/workflows');
const ciPath = join(workflowRoot, 'ci.yml');
const desktopPath = join(
  workflowRoot,
  'alhangeul-desktop.yml',
);
const linuxGuiPath = join(workflowRoot, 'alhangeul-linux-gui.yml');
const pagesPath = join(workflowRoot, 'pages.yml');
const platformWorkflow = await readFile(join(workflowRoot, 'alhangeul-artifact-platform.yml'), 'utf8');
const smokeWorkflow = await readFile(join(workflowRoot, 'alhangeul-windows-smoke.yml'), 'utf8');
const artifactWorkflow = await readFile(join(workflowRoot, 'alhangeul-artifacts.yml'), 'utf8');
const fastWorkflow = await readFile(join(workflowRoot, 'alhangeul-ci-fast.yml'), 'utf8');
const privacyWorkflow = await readFile(join(workflowRoot, 'alhangeul-privacy-observation.yml'), 'utf8');
const coreWorkflow = await readFile(join(workflowRoot, 'alhangeul-thumbnail-core.yml'), 'utf8');
const [ciWorkflow, desktopWorkflow, linuxGuiWorkflow, pagesWorkflow] = await Promise.all([
  readFile(ciPath, 'utf8'),
  readFile(desktopPath, 'utf8'),
  readFile(linuxGuiPath, 'utf8'),
  readFile(pagesPath, 'utf8'),
]);

test('모든 workflow가 공통 또는 전용 contract test inventory에 등록된다', async () => {
  const actual = (await readdir(workflowRoot))
    .filter((name) => /\.ya?ml$/.test(name))
    .sort();
  assert.deepEqual(actual, [
    'alhangeul-artifact-platform.yml',
    'alhangeul-artifacts.yml',
    'alhangeul-ci-fast.yml',
    'alhangeul-desktop.yml',
    'alhangeul-font-performance.yml',
    'alhangeul-hosted-ui-probe.yml',
    'alhangeul-installer-reuse.yml',
    'alhangeul-linux-gui.yml',
    'alhangeul-privacy-observation.yml',
    'alhangeul-production-upgrade-linux.yml',
    'alhangeul-production-upgrade-windows.yml',
    'alhangeul-release-fedora-vm.yml',
    'alhangeul-release-files.yml',
    'alhangeul-release-linux-files.yml',
    'alhangeul-release-promote.yml',
    'alhangeul-site-capture.yml',
    'alhangeul-thumbnail-core.yml',
    'alhangeul-thumbnail-user-context.yml',
    'alhangeul-updater-linux-window-probe.yml',
    'alhangeul-updater-native-acceptance.yml',
    'alhangeul-updater-native-linux.yml',
    'alhangeul-updater-native-negative-acceptance.yml',
    'alhangeul-updater-native-negative-linux.yml',
    'alhangeul-updater-native-negative-windows.yml',
    'alhangeul-updater-native-windows.yml',
    'alhangeul-windows-dialog.yml',
    'alhangeul-windows-guest-probe.yml',
    'alhangeul-windows-pdf.yml',
    'alhangeul-windows-smoke.yml',
    'ci.yml',
    'pages.yml',
    'pr-acceptance.yml',
    'rhwp-upstream-sync.yml',
  ]);
});

test('대상 workflow는 수동 trigger와 최소 권한만 사용한다', () => {
  for (const [name, source] of [
    ['alhangeul-privacy-observation.yml', privacyWorkflow],
    ['ci.yml', ciWorkflow],
    ['alhangeul-desktop.yml', desktopWorkflow],
  ]) {
    const triggerKeys = getSectionChildKeys(source, 'on');
    assert.deepEqual(
      triggerKeys,
      ['workflow_dispatch'],
      `${name} trigger는 workflow_dispatch만 허용한다`,
    );

    const permissions = getSectionAssignments(source, 'permissions');
    assert.deepEqual(
      permissions,
      new Map([['contents', 'read']]),
      `${name} permissions는 contents: read만 허용한다`,
    );
    if (name === 'ci.yml') {
      assert.doesNotMatch(source, /secrets\./i, `${name}은 secret을 참조하지 않는다`);
    }
  }

  assert.doesNotMatch(getJob(platformWorkflow, 'build'), /secrets\./i);
  assert.doesNotMatch(getJob(smokeWorkflow, 'windows-installer-smoke'), /secrets\./i);

  assert.deepEqual(
    getSectionChildKeys(linuxGuiWorkflow, 'on'),
    ['workflow_dispatch'],
  );
  assert.deepEqual(
    getSectionAssignments(linuxGuiWorkflow, 'permissions'),
    new Map([['actions', 'read'], ['contents', 'read']]),
  );
  assert.doesNotMatch(linuxGuiWorkflow, /secrets\./i);
});

test('Pages workflow는 exact SHA 입력과 최소 배포 권한만 사용한다', () => {
  assert.deepEqual(getSectionChildKeys(pagesWorkflow, 'on'), ['workflow_dispatch']);
  assert.match(pagesWorkflow, /^      deploy_ref:$/m);
  assert.match(pagesWorkflow, /^        required: true$/m);
  assert.match(pagesWorkflow, /^        type: string$/m);
  assert.deepEqual(
    getSectionAssignments(pagesWorkflow, 'permissions'),
    new Map([
      ['contents', 'read'],
      ['pages', 'write'],
      ['id-token', 'write'],
    ]),
  );
  assert.match(pagesWorkflow, /^  group: alhangeul-pages$/m);
  assert.match(pagesWorkflow, /^  cancel-in-progress: false$/m);
  assert.match(pagesWorkflow, /^      name: github-pages$/m);
  assert.match(
    pagesWorkflow,
    /^      url: \$\{\{ steps\.deployment\.outputs\.page_url \}\}$/m,
  );
  assert.doesNotMatch(pagesWorkflow, /secrets\./i);
});

test('Pages workflow는 이미 활성화된 정적 site에 기본 configure 입력만 사용한다', () => {
  assert.doesNotMatch(pagesWorkflow, /^\s+enablement:/m);
  assert.doesNotMatch(pagesWorkflow, /^\s+static_site_generator:/m);
});

test('Pages workflow는 입력 SHA를 검증하고 같은 commit만 checkout한다', () => {
  assert.match(
    pagesWorkflow,
    /\[\[ "\$DEPLOY_REF" =~ \^\[0-9a-f\]\{40\}\$ \]\]/,
  );
  assert.match(pagesWorkflow, /WORKFLOW_SHA: \$\{\{ github\.workflow_sha \}\}/);
  assert.match(pagesWorkflow, /\[\[ "\$WORKFLOW_SHA" == "\$DEPLOY_REF" \]\]/);
  assert.match(pagesWorkflow, /ref: \$\{\{ inputs\.deploy_ref \}\}/);
  assert.match(pagesWorkflow, /actual_sha="\$\(git rev-parse HEAD\)"/);
  assert.match(pagesWorkflow, /\[\[ "\$actual_sha" == "\$DEPLOY_REF" \]\]/);
  assertOrdered(pagesWorkflow, [
    '- name: Validate exact deploy ref',
    '- name: Checkout exact Pages source',
    '- name: Verify checked out exact SHA',
    '- name: Setup Node.js',
    'corepack enable',
    'pnpm install --frozen-lockfile',
    'pnpm run build:pages',
    'pnpm run check:pages',
    'node --test tests/updater-release.test.mjs tests/pages.test.mjs tests/actions-workflows.test.mjs',
    'actions/configure-pages@',
    'actions/upload-pages-artifact@',
    'actions/deploy-pages@',
  ]);
});

test('Pages workflow의 공식 Action은 immutable commit과 version을 함께 기록한다', () => {
  const expectedActions = [
    ['actions/checkout', '3d3c42e5aac5ba805825da76410c181273ba90b1', 'v7.0.1'],
    ['actions/setup-node', '820762786026740c76f36085b0efc47a31fe5020', 'v7.0.0'],
    ['actions/configure-pages', '45bfe0192ca1faeb007ade9deae92b16b8254a0d', 'v6.0.0'],
    ['actions/upload-pages-artifact', 'fc324d3547104276b827a68afc52ff2a11cc49c9', 'v5.0.0'],
    ['actions/deploy-pages', 'cd2ce8fcbc39b97be8ca5fce6e763baed58fa128', 'v5.0.0'],
  ];
  for (const [action, sha, version] of expectedActions) {
    assert.ok(
      pagesWorkflow.includes(`uses: ${action}@${sha} # ${version}`),
      `${action} immutable pin이 필요합니다.`,
    );
  }
  assert.doesNotMatch(pagesWorkflow, /uses:\s+[^\s]+@(?:main|master|latest|v\d+)\s*$/m);
});

test('Pages workflow는 정적 Pages 외 release·updater·native 게시를 수행하지 않는다', () => {
  for (const pattern of [
    /\bgh release\b/i,
    /action-gh-release/i,
    /pnpm tauri build/i,
    /createUpdaterArtifacts/i,
    /updater\/stable\.json/i,
    /releases\/download/i,
  ]) {
    assert.doesNotMatch(pagesWorkflow, pattern);
  }
  assert.doesNotMatch(pagesWorkflow, /\brm\s+-rf\b/);
  assert.doesNotMatch(pagesWorkflow, /\bcp\s+-R\b/);
});

test('CI workflow는 제품·release 계약과 automation을 native 검사 전에 실행한다', () => {
  assert.match(ciWorkflow, /^    runs-on: ubuntu-24\.04$/m);
  assertOrdered(ciWorkflow, [
    'pnpm run check:product-boundary',
    'pnpm run check:product-version',
    'pnpm run check:release-metadata',
    'pnpm run check:rhwp-pin',
    'pnpm run test:automation',
    'pnpm run typecheck:gui',
    'pnpm run test:upstream',
    'pnpm run test:studio',
    'pnpm run build:studio',
    'pnpm run test:document-preview',
    'pnpm run clippy:document-preview',
    'pnpm run clippy:document-preview:protocol',
    'pnpm run test:desktop',
    'pnpm run clippy:desktop',
  ]);
});

test('Windows PDF cleanup 선택은 실제 junction test만 검증하며 제품을 패키징하지 않는다', () => {
  const full = getJob(ciWorkflow, 'unit-tests');
  const focused = getJob(ciWorkflow, 'pdf-cleanup-windows');
  assert.match(ciWorkflow, /default: full/);
  assert.match(full, /needs\.select\.outputs\.profile == 'native'/);
  assert.match(getJob(ciWorkflow, 'select'), /inputs\.scope != 'pdf-cleanup-windows'/);
  assert.match(focused, /inputs\.scope == 'pdf-cleanup-windows'/);
  assert.match(focused, /runs-on: windows-2025/);
  assert.match(focused, /--lib pdf_temp_cleanup::tests -- --nocapture/);
  assert.match(focused, /grep -F 'windows_junctions_are_preserved_without_touching_target \.\.\. ok'/);
  assert.match(focused, /git rev-parse HEAD > pdf-cleanup-context\.txt/);
  assert.match(focused, /if: \$\{\{ always\(\) \}\}/);
  assert.doesNotMatch(focused, /build:desktop|build:thumbnail|test:gui|tauri build|secrets\./);
});

test('cleanup test의 resource 예외는 test step에만 한정하고 배포 resource를 보존한다', async () => {
  const step = getStepContaining(ciWorkflow, 'Test actual Windows PDF cleanup');
  const override = step.match(/^          TAURI_CONFIG: '([^']+)'$/m);
  assert.ok(override, 'test step env의 명시적인 JSON override가 필요합니다');
  assert.match(step, /^        env:$/m);
  assert.deepEqual(JSON.parse(override[1]), { bundle: { resources: [] } });
  assert.doesNotMatch(ciWorkflow.replace(step, ''), /TAURI_CONFIG/);
  assert.doesNotMatch(step, /GITHUB_ENV|GITHUB_OUTPUT|continue-on-error/);
  const focused = getJob(ciWorkflow, 'pdf-cleanup-windows');
  assert.doesNotMatch(focused, /thumbnail-resources|AlhangeulThumbnail(?:Handler|Worker)/);
  const config = JSON.parse(await readFile(
    join(repoRoot, 'apps/desktop/src-tauri/tauri.windows.conf.json'), 'utf8',
  ));
  assert.deepEqual(config.bundle.resources, {
    'windows/thumbnail-resources/AlhangeulThumbnailHandler.dll': 'AlhangeulThumbnailHandler.dll',
    'windows/thumbnail-resources/AlhangeulThumbnailWorker.exe': 'AlhangeulThumbnailWorker.exe',
  });
});

test('native matrix consumes the selector contract and keeps Windows independent', () => {
  assert.match(platformWorkflow, /matrix: \$\{\{ fromJSON\(inputs.matrix\) \}\}/);
  assert.match(artifactWorkflow, /matrix: \$\{\{ needs.plan.outputs.windows_matrix \}\}/);
  assert.match(artifactWorkflow, /matrix: \$\{\{ needs.plan.outputs.linux_matrix \}\}/);
  for (const job of ['windows', 'linux']) assert.match(getJob(artifactWorkflow, job), /needs: \[plan, fast\]/);
});

test('desktop workflow는 checkout 전에 Git LF byte를 command scope로 고정한다', () => {
  const environment = getSectionAssignments(platformWorkflow, 'env');

  assert.equal(environment.get('GIT_CONFIG_COUNT'), '"1"');
  assert.equal(environment.get('GIT_CONFIG_KEY_0'), 'core.autocrlf');
  assert.equal(environment.get('GIT_CONFIG_VALUE_0'), '"false"');
  assert.ok(
    platformWorkflow.indexOf('GIT_CONFIG_COUNT:') <
      platformWorkflow.indexOf('- name: Checkout'),
  );
});

test('Windows thumbnail core probe는 exact checkout에서 진단을 항상 보존한다', () => {
  assertOrdered(coreWorkflow, [
    '- name: Prepare Windows thumbnail core diagnostics',
    '- name: Build Windows thumbnail core probe',
    '- name: Run Windows thumbnail core probe',
    '- name: Record Windows thumbnail core probe outcome',
    '- name: Upload Windows thumbnail core diagnostics',
    '- name: Require Windows thumbnail core probe success',
  ]);

  const buildStep = getStepContaining(
    coreWorkflow,
    'cargo build --manifest-path third_party/rhwp/Cargo.toml',
  );
  const probeStep = getStepContaining(
    coreWorkflow,
    'benchmark-thumbnail-core.ps1',
  );
  const contextStep = getStepContaining(coreWorkflow, 'workflow-context.json');
  const outcomeStep = getStepContaining(coreWorkflow, 'step-outcomes.json');
  const uploadStep = getStepContaining(
    coreWorkflow,
    'alhangeul-windows-x64-thumbnail-core',
  );
  const gateStep = getStepContaining(
    coreWorkflow,
    'Windows thumbnail core probe gate failed',
  );

  assert.match(buildStep, /^\s{8}id: build-thumbnail-core-probe$/m);
  assert.match(buildStep, /^\s{8}if: matrix\.name == 'windows-x64'$/m);
  assert.match(buildStep, /^\s{8}continue-on-error: true$/m);
  assert.match(buildStep, /--locked --bin rhwp --release/);
  assert.match(
    probeStep,
    /^\s{8}if: matrix\.name == 'windows-x64' && steps\.build-thumbnail-core-probe\.outcome == 'success'$/m,
  );
  assert.match(probeStep, /^\s{8}continue-on-error: true$/m);
  assert.match(probeStep, /-FixtureRoot 'third_party\\rhwp\\saved'/);
  assert.match(probeStep, /-OutputDirectory 'diagnostics\\thumbnail-core'/);
  for (const step of [contextStep, outcomeStep]) {
    assert.match(step, /repositorySha = \(git rev-parse HEAD\)\.Trim\(\)/);
  }
  for (const step of [outcomeStep, uploadStep, gateStep]) {
    assert.match(
      step,
      /^\s{8}if: \$\{\{ always\(\) && matrix\.name == 'windows-x64' \}\}$/m,
    );
  }
  assert.match(uploadStep, /uses: actions\/upload-artifact@043fb46d1a93c77aae656e7c1c64a875d1fc6a0a/);
  assert.match(uploadStep, /path: diagnostics\/thumbnail-core\/\*\*/);
  assert.match(uploadStep, /^\s{10}if-no-files-found: error$/m);
  assert.match(uploadStep, /^\s{10}retention-days: 14$/m);
  for (const outcome of [
    'steps.build-thumbnail-core-probe.outcome',
    'steps.run-thumbnail-core-probe.outcome',
    'steps.upload-thumbnail-core-diagnostics.outcome',
  ]) {
    assert.ok(gateStep.includes(outcome), `probe gate outcome이 필요합니다: ${outcome}`);
  }
});

test('Linux thumbnail core probe는 x64 arm64 resource 증거를 각각 보존한다', () => {
  assertOrdered(coreWorkflow, [
    '- name: Prepare Linux thumbnail core diagnostics',
    '- name: Run Linux thumbnail core probe',
    '- name: Record Linux thumbnail core probe outcome',
    '- name: Upload Linux thumbnail core diagnostics',
    '- name: Require Linux thumbnail core probe success',
  ]);
  const installStep = getStepContaining(coreWorkflow, 'Install Linux dependencies');
  const probeStep = getStepContaining(
    coreWorkflow,
    './scripts/benchmark-linux-thumbnail-core.sh',
  );
  const outcomeStep = getStepContaining(
    coreWorkflow,
    'Record Linux thumbnail core probe outcome',
  );
  const uploadStep = getStepContaining(
    coreWorkflow,
    'alhangeul-${{ matrix.name }}-thumbnail-core',
  );
  const gateStep = getStepContaining(
    coreWorkflow,
    'Require Linux thumbnail core probe success',
  );
  for (const dependency of ['time', 'zip']) {
    assert.match(installStep, new RegExp(`^            ${dependency}(?: \\\\)?$`, 'm'));
  }
  assert.match(probeStep, /^        id: run-linux-thumbnail-core-probe$/m);
  assert.match(probeStep, /^        if: startsWith\(matrix\.name, 'linux-'\)$/m);
  assert.match(probeStep, /^        continue-on-error: true$/m);
  assert.match(probeStep, /"\$GITHUB_WORKSPACE\/third_party\/rhwp\/saved"/);
  assert.match(probeStep, /diagnostics\/thumbnail-core-\$\{\{ matrix\.name \}\}/);
  for (const step of [outcomeStep, uploadStep, gateStep]) {
    assert.match(
      step,
      /^        if: \$\{\{ always\(\) && startsWith\(matrix\.name, 'linux-'\) \}\}$/m,
    );
  }
  assert.match(uploadStep, /uses: actions\/upload-artifact@043fb46d1a93c77aae656e7c1c64a875d1fc6a0a/);
  assert.match(uploadStep, /path: diagnostics\/thumbnail-core-\$\{\{ matrix\.name \}\}\/\*\*/);
  assert.match(uploadStep, /^          if-no-files-found: error$/m);
  assert.match(uploadStep, /^          retention-days: 14$/m);
  assert.match(gateStep, /steps\.run-linux-thumbnail-core-probe\.outcome/);
  assert.match(gateStep, /steps\.upload-linux-thumbnail-core-diagnostics\.outcome/);
  assert.match(gateStep, /\[\[ "\$PROBE_OUTCOME" == success \]\]/);
  assert.match(gateStep, /\[\[ "\$UPLOAD_OUTCOME" == success \]\]/);
  assert.doesNotMatch(probeStep, /\|\| true/);
  assert.doesNotMatch(gateStep, /continue-on-error: true/);
});

test('Linux package lifecycle은 build 산출물을 검사하고 evidence를 always gate한다', () => {
  const install = getStepContaining(platformWorkflow, 'Install Linux dependencies');
  for (const dependency of ['rpm', 'xdg-utils', 'shared-mime-info']) {
    assert.match(install, new RegExp(`^            ${dependency}(?: \\\\)?$`, 'm'));
  }
  const smoke = getStepContaining(platformWorkflow, 'Run Linux thumbnail package lifecycle');
  const record = getStepContaining(platformWorkflow, 'Record Linux thumbnail package outcome');
  const upload = getStepContaining(platformWorkflow, 'Upload Linux thumbnail package evidence');
  const gate = getStepContaining(platformWorkflow, 'Require Linux thumbnail package success');
  assert.match(smoke, /^        id: linux-thumbnail-package-smoke$/m);
  assert.match(smoke, /^        continue-on-error: true$/m);
  assert.match(smoke, /^        timeout-minutes: 15$/m);
  assert.match(smoke, /bash scripts\/linux-thumbnail-package-smoke\.sh/);
  assertOrdered(smoke, ['set -euo pipefail', 'bash scripts/linux-thumbnail-mime-smoke.sh', 'bash scripts/linux-thumbnail-package-smoke.sh']);
  assert.match(record, /linux-thumbnail-packages\.json\*/);
  assert.match(smoke, /tee "\$OUTPUT_ROOT\/lifecycle\.log"/);
  for (const step of [record, upload, gate]) {
    assert.match(step, /^        if: \$\{\{ always\(\) && startsWith\(matrix\.name, 'linux-'\) \}\}$/m);
  }
  assert.match(upload, /if-no-files-found: error/);
  assert.match(gate, /steps\.linux-thumbnail-package-smoke\.outcome/);
  assert.match(gate, /steps\.upload-linux-thumbnail-package-evidence\.outcome/);
});

test('desktop workflow는 checkout commit을 검증하고 pretest를 순서대로 실행한다', () => {
  assert.match(
    platformWorkflow,
    /ref: \$\{\{ inputs\.build_ref \|\| github\.sha \}\}/,
  );
  assert.match(
    platformWorkflow,
    /EXPECTED_BUILD_REF: \$\{\{ inputs\.build_ref \|\| github\.sha \}\}/,
  );
  assert.match(
    platformWorkflow,
    /expected_sha="\$\(git rev-parse "\$\{EXPECTED_BUILD_REF\}\^\{commit\}"\)"/,
  );
  assert.match(platformWorkflow, /actual_sha="\$\(git rev-parse HEAD\)"/);

  assertOrdered(fastWorkflow, [
    'pnpm run check:product-boundary', 'pnpm run check:product-version',
    'pnpm run check:release-metadata', 'pnpm run check:rhwp-pin',
    'pnpm run test:automation', 'pnpm run test:upstream', 'pnpm run test:studio',
  ]);
  assert.match(getJob(artifactWorkflow, 'windows'), /needs: \[plan, fast\]/);
  assert.match(getJob(artifactWorkflow, 'linux'), /needs: \[plan, fast\]/);
  assertOrdered(platformWorkflow, [
    'pnpm run test:document-preview',
    'pnpm run clippy:document-preview',
    'pnpm run clippy:document-preview:protocol',
    'pnpm run build:thumbnail-binaries',
    'pnpm run test:desktop',
    'pnpm run clippy:desktop',
    'pnpm run test:thumbnail-worker:windows',
    'pnpm run test:thumbnail-handler:windows',
    'pnpm run clippy:thumbnail-worker:windows',
    'pnpm run clippy:thumbnail-handler:windows',
    'pnpm tauri build',
  ]);

  for (const command of [
    'pnpm run test:document-preview',
    'pnpm run clippy:document-preview',
    'pnpm run clippy:document-preview:protocol',
    'pnpm run test:desktop',
    'pnpm run clippy:desktop',
  ]) {
    const step = getStepContaining(platformWorkflow, command);
    assert.match(step, /^\s{8}if: inputs\.run_tests$/m);
  }

  const thumbnailBuild = getStepContaining(
    platformWorkflow,
    'pnpm run build:thumbnail-binaries',
  );
  assert.match(thumbnailBuild, /^\s{8}if: matrix\.name == 'windows-x64'$/m);
  assert.match(thumbnailBuild, /--target x86_64-pc-windows-msvc/);
  for (const command of [
    'pnpm run test:thumbnail-worker:windows',
    'pnpm run test:thumbnail-handler:windows',
    'pnpm run clippy:thumbnail-worker:windows',
    'pnpm run clippy:thumbnail-handler:windows',
  ]) {
    const step = getStepContaining(platformWorkflow, command);
    assert.match(
      step,
      /^\s{8}if: inputs\.run_tests && matrix\.name == 'windows-x64'$/m,
    );
  }
});

test('desktop workflow는 build 뒤 bundle을 검증하고 inventory와 함께 올린다', () => {
  assertOrdered(platformWorkflow, [
    '- name: Build Tauri bundles',
    '- name: Stage Windows thumbnail verification copies',
    '- name: Verify bundle artifact',
    '- name: Upload bundle artifact',
  ]);
  assert.match(
    platformWorkflow,
    /run: pnpm tauri build --verbose --target "\$\{\{ matrix\.target \}\}" \$\{\{ matrix\.bundle_args \}\}/,
  );
  assert.match(
    platformWorkflow,
    /BUNDLE_ROOT: apps\/desktop\/src-tauri\/target\/\$\{\{ matrix\.target \}\}\/release\/bundle/,
  );
  const thumbnailCopies = getStepContaining(
    platformWorkflow,
    'Stage Windows thumbnail verification copies',
  );
  assert.match(thumbnailCopies, /^\s{8}if: matrix\.name == 'windows-x64'$/m);
  assert.match(thumbnailCopies, /verification\/AlhangeulThumbnailHandler\.dll/);
  assert.match(thumbnailCopies, /verification\/AlhangeulThumbnailWorker\.exe/);
  assert.match(
    platformWorkflow,
    /--platform "\$\{\{ matrix\.name \}\}"/,
  );
  assert.match(platformWorkflow, /--root "\$BUNDLE_ROOT"/);
  assert.match(
    platformWorkflow,
    /--write-inventory "\$BUNDLE_ROOT\/alhangeul-artifact-inventory\.json"/,
  );
  assert.match(
    platformWorkflow,
    /path: apps\/desktop\/src-tauri\/target\/\$\{\{ matrix\.target \}\}\/release\/bundle\/\*\*/,
  );
  assert.match(platformWorkflow, /^\s{10}if-no-files-found: error$/m);
  assert.match(platformWorkflow, /^\s{10}retention-days: 14$/m);
});

test('fresh Windows smoke consumes only its successful Windows producer', () => {
  const caller = getJob(artifactWorkflow, 'smoke');
  assert.match(caller, /needs: \[plan, windows\]/);
  assert.doesNotMatch(caller, /needs:.*linux|needs:.*core/);
  assert.match(caller, /artifact_id: \$\{\{ needs.windows.outputs.artifact_id \}\}/);
  const job = getJob(smokeWorkflow, 'windows-installer-smoke');
  assert.match(job, /runs-on: windows-2025/);
  assert.match(job, /artifact-ids: \$\{\{ inputs.artifact_id \}\}/);
  assert.doesNotMatch(job, /cargo |tauri build/);
});

test('installer smoke job은 exact ref와 Windows x64 artifact를 고정한다', () => {
  const job = getJob(smokeWorkflow, 'windows-installer-smoke');

  assert.match(
    job,
    /ref: \$\{\{ inputs\.build_ref \|\| github\.sha \}\}/,
  );
  assert.match(job, /^\s{10}submodules: true$/m);
  assert.match(
    job,
    /EXPECTED_BUILD_REF: \$\{\{ inputs\.build_ref \|\| github\.sha \}\}/,
  );
  assert.match(job, /git rev-parse "\$env:EXPECTED_BUILD_REF\^\{commit\}"/);
  assert.match(job, /git rev-parse HEAD/);
  assert.doesNotMatch(
    job,
    /\(git rev-parse [^\n]*\)\.Trim\(\)/,
    'git 실패는 null 참조가 아니라 exit code 검사로 보고돼야 합니다.',
  );
  assert.match(job, /\[string\]::IsNullOrWhiteSpace\(\$expectedSha\)/);
  assert.match(job, /\[string\]::IsNullOrWhiteSpace\(\$actualSha\)/);
  assert.match(job, /uses: actions\/download-artifact@3e5f45b2cfb9172054b4087a40e8e0b5a5461e7c/);
  assert.match(job, /artifact-ids: \$\{\{ inputs.artifact_id \}\}/);
  assert.match(job, /digest-mismatch: error/);
  assert.match(job, /path: artifacts\/windows-x64$/m);
});

test('installer smoke는 root version과 세 입력을 PowerShell script에 전달한다', () => {
  const job = getJob(smokeWorkflow, 'windows-installer-smoke');
  const step = getStepContaining(job, 'installer-smoke.ps1');

  assert.match(step, /^\s{8}id: run-installer-smoke$/m);
  assert.match(step, /^\s{8}continue-on-error: true$/m);
  assert.match(step, /^\s{8}shell: powershell$/m);
  assert.match(step, /Get-Content -LiteralPath 'package\.json' -Raw/);
  assert.match(step, /-ArtifactRoot 'artifacts\\windows-x64'/);
  assert.match(
    step,
    /-OutputDirectory 'diagnostics\\windows-installer-smoke'/,
  );
  assert.match(step, /-ExpectedVersion \$expectedVersion/);
  assert.match(step, /-InstallerKind \$env:INSTALLER_KIND/);
  assert.match(job, /INSTALLER_KIND: \$\{\{ matrix\.installer \}\}/);
});

test('installer smoke 진단은 항상 보존되고 마지막 gate가 실패를 전달한다', () => {
  const job = getJob(smokeWorkflow, 'windows-installer-smoke');
  const prepareStep = getStepContaining(job, 'workflow-context.json');
  const recordStep = getStepContaining(job, 'step-outcomes.json');
  const uploadStep = getStepContaining(
    job,
    'name: alhangeul-desktop-windows-x64-${{ matrix.artifact }}',
  );
  const gateStep = getStepContaining(job, 'Windows installer smoke gate failed');

  assert.match(prepareStep, /^\s{8}if: \$\{\{ always\(\) \}\}$/m);
  assert.match(
    prepareStep,
    /New-Item -ItemType Directory -Path \$output -Force/,
  );
  assert.match(recordStep, /^\s{8}if: \$\{\{ always\(\) \}\}$/m);
  for (const [name, step] of [
    ['prepare', prepareStep],
    ['record', recordStep],
  ]) {
    assert.match(
      step,
      /\$output = Join-Path \$env:GITHUB_WORKSPACE 'diagnostics\\windows-installer-smoke'/,
      `${name} step은 diagnostic 경로를 workspace 기준으로 해석해야 합니다.`,
    );
  }
  assert.match(uploadStep, /^\s{8}if: \$\{\{ always\(\) \}\}$/m);
  assert.match(uploadStep, /uses: actions\/upload-artifact@043fb46d1a93c77aae656e7c1c64a875d1fc6a0a/);
  assert.match(
    uploadStep,
    /path: diagnostics\/windows-installer-smoke\/\*\*/,
  );
  assert.match(uploadStep, /^\s{10}if-no-files-found: error$/m);
  assert.match(uploadStep, /^\s{10}retention-days: 14$/m);
  assert.match(gateStep, /^\s{8}if: \$\{\{ always\(\) \}\}$/m);
  for (const outcome of [
    'steps.smoke-checkout.outcome',
    'steps.verify-smoke-commit.outcome',
    'steps.download-windows-bundle.outcome',
    'steps.run-installer-smoke.outcome',
    'steps.upload-installer-smoke-diagnostics.outcome',
  ]) {
    assert.ok(gateStep.includes(outcome), `gate outcome이 필요합니다: ${outcome}`);
  }
});

test('일반 build와 CI에는 release, Pages, deploy action이 없다', () => {
  const forbiddenPatterns = [
    /actions\/upload-pages-artifact/i,
    /actions\/deploy-pages/i,
    /action-gh-release/i,
    /\bgh release\b/i,
    /\bdeploy-pages\b/i,
  ];

  for (const [name, source] of [
    ['ci.yml', ciWorkflow],
    ['alhangeul-desktop.yml build', getJob(platformWorkflow, 'build')],
    ['alhangeul-desktop.yml smoke', getJob(smokeWorkflow, 'windows-installer-smoke')],
    ['alhangeul-desktop.yml updater build', getJob(desktopWorkflow, 'build-updater')],
    ['alhangeul-desktop.yml acceptance build', getJob(desktopWorkflow, 'build-updater-acceptance')],
    ['alhangeul-desktop.yml acceptance verify', getJob(desktopWorkflow, 'verify-updater-acceptance')],
    ['alhangeul-linux-gui.yml', linuxGuiWorkflow],
  ]) {
    for (const pattern of forbiddenPatterns) {
      assert.doesNotMatch(source, pattern, `${name}에 배포 action을 허용하지 않는다`);
    }
  }
});

test('desktop updater 입력은 기본 비활성 publish와 exact release identity를 요구한다', () => {
  const dispatch = getTopLevelSection(desktopWorkflow, 'on').join('\n');
  assert.match(dispatch, /^      mode:$/m);
  assert.match(dispatch, /^        default: artifact$/m);
  assert.match(dispatch, /^          - updater$/m);
  assert.match(dispatch, /^          - updater-acceptance$/m);
  assert.match(dispatch, /^          - updater-native-acceptance$/m);
  assert.match(dispatch, /^      release_version:$/m);
  assert.match(dispatch, /^      release_tag:$/m);
  assert.match(dispatch, /^      release_notes:$/m);
  assert.match(dispatch, /^      publish_release:$/m);
  assert.match(dispatch, /^        default: false$/m);

  const job = getJob(desktopWorkflow, 'build-updater');
  assert.match(job, /^    if: \$\{\{ inputs\.mode == 'updater' \}\}$/m);
  assert.match(job, /\[\[ "\$BUILD_REF" =~ \^\[0-9a-f\]\{40\}\$ \]\]/);
  assert.match(job, /\[\[ "\$BUILD_REF" == "\$WORKFLOW_SHA" \]\]/);
  assert.match(job, /\[\[ "\$RELEASE_TAG" == "v\$RELEASE_VERSION" \]\]/);
  assert.match(job, /\[\[ -n "\$RELEASE_NOTES" \]\]/);
  assert.match(job, /ref: \$\{\{ inputs\.build_ref \}\}/);
});

test('updater build는 Windows/Linux x64와 tracked config·서명 inventory만 사용한다', () => {
  const job = getJob(desktopWorkflow, 'build-updater');
  assert.match(job, /name: windows-x64[\s\S]*target: x86_64-pc-windows-msvc[\s\S]*bundles: msi,nsis/);
  assert.match(job, /name: linux-x64[\s\S]*target: x86_64-unknown-linux-gnu[\s\S]*bundles: appimage/);
  assert.doesNotMatch(job, /linux-arm64|aarch64|--bundles deb/);
  assert.match(job, /^    environment: release$/m);
  assert.doesNotMatch(getJob(platformWorkflow, 'build'), /^    environment: release$/m);
  assertOrdered(job, [
    '- name: Validate exact updater inputs',
    '- name: Checkout exact updater source',
    '- name: Verify tracked updater release config',
    'pnpm run check:release-metadata',
    '- name: Build signed updater bundles',
    'pnpm run check:updater-artifacts',
    '- name: Upload verified updater artifact slice',
  ]);
  assert.match(job, /UPDATER_CONFIG: \$\{\{ github\.workspace \}\}\/apps\/desktop\/src-tauri\/tauri\.updater\.conf\.json/);
  assert.match(job, /--config "\$UPDATER_CONFIG"/);
  assert.match(job, /--targets "\$\{\{ matrix\.updater_targets \}\}"/);
  assert.match(job, /require\(process\.env\.UPDATER_CONFIG\)\.plugins\.updater\.pubkey/);
  assert.doesNotMatch(job, /require\('\$UPDATER_CONFIG'\)/);
  assert.doesNotMatch(job, /secrets\.TAURI_UPDATER_PUBLIC_KEY/);
  const signingStep = getStepContaining(job, 'Build signed updater bundles');
  assert.match(signingStep, /TAURI_SIGNING_PRIVATE_KEY: \$\{\{ secrets\.TAURI_SIGNING_PRIVATE_KEY \}\}/);
  assert.match(signingStep, /TAURI_SIGNING_PRIVATE_KEY_PASSWORD: \$\{\{ secrets\.TAURI_SIGNING_PRIVATE_KEY_PASSWORD \}\}/);
  assert.equal((job.match(/secrets\.TAURI_SIGNING_PRIVATE_KEY \}\}/g) ?? []).length, 1);
  assert.equal((job.match(/secrets\.TAURI_SIGNING_PRIVATE_KEY_PASSWORD/g) ?? []).length, 1);

  for (const artifactPath of [
    'apps/desktop/src-tauri/target/x86_64-pc-windows-msvc/release/bundle/msi/*.msi',
    'apps/desktop/src-tauri/target/x86_64-pc-windows-msvc/release/bundle/msi/*.msi.sig',
    'apps/desktop/src-tauri/target/x86_64-pc-windows-msvc/release/bundle/nsis/*-setup.exe',
    'apps/desktop/src-tauri/target/x86_64-pc-windows-msvc/release/bundle/nsis/*-setup.exe.sig',
    'apps/desktop/src-tauri/target/x86_64-unknown-linux-gnu/release/bundle/appimage/*.AppImage',
    'apps/desktop/src-tauri/target/x86_64-unknown-linux-gnu/release/bundle/appimage/*.AppImage.sig',
  ]) {
    assert.ok(job.includes(artifactPath), `최종 updater 경로가 필요합니다: ${artifactPath}`);
  }
  const uploadStep = getStepContaining(job, 'Upload verified updater artifact slice');
  assert.match(uploadStep, /^\s{10}path: \$\{\{ matrix\.artifact_paths \}\}$/m);
  assert.doesNotMatch(
    uploadStep,
    /bundle\/\*\*/,
    'AppDir 등 빌드 중간 산출물을 updater artifact에 포함하지 않아야 합니다.',
  );
});

test('updater inventory 검증은 게시와 분리되어 read-only complete inventory를 남긴다', () => {
  const job = getJob(desktopWorkflow, 'verify-updater-release');

  assert.match(job, /^    needs: build-updater$/m);
  assert.match(job, /^    if: \$\{\{ inputs\.mode == 'updater' \}\}$/m);
  assert.match(job, /^    permissions:\n      contents: read$/m);
  assert.doesNotMatch(job, /^    environment: release$/m);
  assert.doesNotMatch(job, /TAURI_SIGNING_PRIVATE_KEY/);
  assert.doesNotMatch(job, /secrets\./);
  assertOrdered(job, [
    '- name: Checkout exact inventory source',
    '- name: Verify updater inventory source SHA',
    '- name: Read tracked updater public key',
    'pnpm run check:release-metadata',
    '- name: Download verified updater slices',
    'pattern: alhangeul-updater-*-x64',
    '- name: Create complete release inventory',
    '--write-inventory updater-inventory/alhangeul-updater-release-inventory.json',
    '- name: Upload verified updater release inventory',
  ]);

  const uploadStep = getStepContaining(
    job,
    'name: alhangeul-updater-release-inventory',
  );
  assert.match(
    uploadStep,
    /^\s{10}path: updater-inventory\/alhangeul-updater-release-inventory\.json$/m,
  );
});

test('updater acceptance build는 고정 N/N+1과 Windows·Linux x64만 비게시로 만든다', () => {
  const job = getJob(desktopWorkflow, 'build-updater-acceptance');
  assert.match(job, /^    if: \$\{\{ inputs\.mode == 'updater-acceptance' \}\}$/m);
  assert.match(job, /^    environment: release$/m);
  assert.equal((job.match(/^          - role: n$/gm) ?? []).length, 2);
  assert.equal((job.match(/^          - role: n-plus-one$/gm) ?? []).length, 2);
  assert.equal((job.match(/^            version: 99\.1\.0$/gm) ?? []).length, 2);
  assert.equal((job.match(/^            version: 99\.1\.1$/gm) ?? []).length, 2);
  assert.equal((job.match(/^            name: windows-x64$/gm) ?? []).length, 2);
  assert.equal((job.match(/^            name: linux-x64$/gm) ?? []).length, 2);
  assert.doesNotMatch(job, /linux-arm64|aarch64|--bundles deb/);
  assertOrdered(job, [
    '- name: Validate exact updater acceptance inputs',
    '[[ "$BUILD_REF" == "$WORKFLOW_SHA" ]]',
    '[[ "$PUBLISH_RELEASE" == "false" ]]',
    '- name: Checkout exact updater acceptance source',
    '- name: Create external updater acceptance config',
    'pnpm run build:updater-acceptance-config',
    '- name: Build signed updater acceptance bundles',
    'pnpm run check:updater-acceptance',
    '- name: Upload verified updater acceptance slice',
  ]);
  assert.match(job, /UPDATER_CONFIG: \$\{\{ runner\.temp \}\}\/alhangeul-updater-acceptance-/);
  assert.match(job, /--role "\$ACCEPTANCE_ROLE"/);
  assert.match(job, /--config "\$UPDATER_ACCEPTANCE_CONFIG"/);
  const signingStep = getStepContaining(job, 'Build signed updater acceptance bundles');
  assert.match(signingStep, /TAURI_SIGNING_PRIVATE_KEY: \$\{\{ secrets\.TAURI_SIGNING_PRIVATE_KEY \}\}/);
  assert.match(signingStep, /TAURI_SIGNING_PRIVATE_KEY_PASSWORD: \$\{\{ secrets\.TAURI_SIGNING_PRIVATE_KEY_PASSWORD \}\}/);
  assert.equal((job.match(/secrets\.TAURI_SIGNING_PRIVATE_KEY \}\}/g) ?? []).length, 1);
  assert.equal((job.match(/secrets\.TAURI_SIGNING_PRIVATE_KEY_PASSWORD/g) ?? []).length, 1);
  assert.doesNotMatch(job, /contents:\s*write|\bgh release\b|action-gh-release/i);
});

test('updater acceptance candidate 검증은 read-only로 정확히 8개 공개 후보를 만든다', () => {
  const job = getJob(desktopWorkflow, 'verify-updater-acceptance');
  assert.match(job, /^    needs: build-updater-acceptance$/m);
  assert.match(job, /^    if: \$\{\{ inputs\.mode == 'updater-acceptance' \}\}$/m);
  assert.match(job, /^    permissions:\n      contents: read$/m);
  assert.doesNotMatch(job, /^    environment: release$/m);
  assert.doesNotMatch(job, /secrets\.|TAURI_SIGNING_PRIVATE_KEY/);
  assertOrdered(job, [
    '- name: Checkout exact updater acceptance inventory source',
    '- name: Verify updater acceptance inventory source SHA',
    '- name: Download updater acceptance N Windows slice',
    'name: alhangeul-updater-acceptance-n-windows-x64',
    '- name: Download updater acceptance N Linux slice',
    '- name: Download updater acceptance N+1 Windows slice',
    '- name: Download updater acceptance N+1 Linux slice',
    '- name: Create updater acceptance N inventory',
    '--role n',
    '- name: Create updater acceptance N+1 candidate',
    '--role n-plus-one',
    '--write-inventory updater-acceptance-output/alhangeul-updater-test-inventory.json',
    '--write-manifest updater-acceptance-output/alhangeul-updater-test.json',
    '[[ "${#assets[@]}" -eq 8 ]]',
    '- name: Upload updater acceptance public candidate',
  ]);
  const candidateUpload = getStepContaining(job, 'name: alhangeul-updater-acceptance-candidate');
  for (const path of [
    '**/*.msi',
    '**/*.msi.sig',
    '**/*-setup.exe',
    '**/*-setup.exe.sig',
    '**/*.AppImage',
    '**/*.AppImage.sig',
    'alhangeul-updater-test-inventory.json',
    'alhangeul-updater-test.json',
  ]) {
    assert.ok(candidateUpload.includes(path), `acceptance candidate asset이 필요합니다: ${path}`);
  }
  assert.match(candidateUpload, /^\s{10}retention-days: 14$/m);
  assert.doesNotMatch(job, /contents:\s*write|\bgh release\b|action-gh-release/i);
});

test('updater publish는 boolean gate와 job-level write 권한 뒤 complete inventory만 게시한다', () => {
  const job = getJob(desktopWorkflow, 'publish-updater');
  assert.match(job, /^    needs: \[build-updater, verify-updater-release\]$/m);
  assert.match(job, /^    if: \$\{\{ inputs\.mode == 'updater' && inputs\.publish_release \}\}$/m);
  assert.match(job, /^    environment: release$/m);
  assert.match(job, /^    permissions:\n      contents: write$/m);
  assert.doesNotMatch(job, /TAURI_SIGNING_PRIVATE_KEY/);
  assert.doesNotMatch(job, /secrets\.TAURI_UPDATER_PUBLIC_KEY/);
  assert.match(job, /require\(process\.env\.UPDATER_CONFIG\)\.plugins\.updater\.pubkey/);
  assert.doesNotMatch(job, /require\('\$UPDATER_CONFIG'\)/);
  assertOrdered(job, [
    '- name: Verify tracked updater release config',
    'pnpm run check:release-metadata',
    '- name: Download verified updater slices',
    'pattern: alhangeul-updater-*-x64',
    '- name: Create complete release inventory',
    '--write-inventory updater-release/alhangeul-updater-release-inventory.json',
    '- name: Publish exact GitHub Release',
    'gh release create "$RELEASE_TAG"',
  ]);
  assert.match(job, /--target "\$SOURCE_SHA"/);
  assert.match(job, /\[\[ "\$\{#assets\[@\]\}" -eq 7 \]\]/);
});

function getTopLevelSection(source, name) {
  const lines = source.split(/\r?\n/);
  const start = lines.findIndex((line) => line === `${name}:`);
  assert.notEqual(start, -1, `${name} top-level section이 필요합니다`);

  let end = lines.length;
  for (let index = start + 1; index < lines.length; index += 1) {
    if (/^[A-Za-z0-9_-]+:/.test(lines[index])) {
      end = index;
      break;
    }
  }
  return lines.slice(start + 1, end);
}

function getSectionChildKeys(source, name) {
  return getTopLevelSection(source, name)
    .map((line) => line.match(/^  ([A-Za-z0-9_-]+):/))
    .filter(Boolean)
    .map((match) => match[1]);
}

function getSectionAssignments(source, name) {
  const assignments = new Map();
  for (const line of getTopLevelSection(source, name)) {
    const match = line.match(/^  ([A-Za-z0-9_-]+):\s*(\S+)\s*$/);
    if (match) assignments.set(match[1], match[2]);
  }
  return assignments;
}

function getJob(source, name) {
  const lines = source.split(/\r?\n/);
  const start = lines.findIndex((line) => line === `  ${name}:`);
  assert.notEqual(start, -1, `${name} job이 필요합니다`);

  let end = lines.length;
  for (let index = start + 1; index < lines.length; index += 1) {
    if (/^  [A-Za-z0-9_-]+:/.test(lines[index])) {
      end = index;
      break;
    }
  }
  return lines.slice(start, end).join('\n');
}

function assertOrdered(source, markers) {
  let previous = -1;
  for (const marker of markers) {
    const index = source.indexOf(marker);
    assert.notEqual(index, -1, `workflow marker가 필요합니다: ${marker}`);
    assert.ok(index > previous, `workflow 순서가 올바르지 않습니다: ${marker}`);
    previous = index;
  }
}

function getStepContaining(source, marker) {
  const lines = source.split(/\r?\n/);
  const markerLine = lines.findIndex((line) => line.includes(marker));
  assert.notEqual(markerLine, -1, `workflow command가 필요합니다: ${marker}`);

  let start = markerLine;
  while (start >= 0 && !/^      - name: /.test(lines[start])) {
    start -= 1;
  }
  assert.notEqual(start, -1, `workflow step 시작을 찾을 수 없습니다: ${marker}`);

  let end = lines.length;
  for (let index = markerLine + 1; index < lines.length; index += 1) {
    if (/^      - name: /.test(lines[index])) {
      end = index;
      break;
    }
  }
  return lines.slice(start, end).join('\n');
}
