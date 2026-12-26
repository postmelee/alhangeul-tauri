import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('Windows GUI 검증은 두 드라이버 출력 형식에서 같은 WebView2 버전만 허용한다', async () => {
  const script = await readFile(new URL('../scripts/ci/prepare-webview-driver.ps1', import.meta.url), 'utf8');
  const pattern = script.match(/\$actual -notmatch "([^"]+)"/)?.[1];
  assert.ok(pattern);
  const version = '158.0.4370.61';
  const check = new RegExp(pattern.replace('$([regex]::Escape($version))', version.replaceAll('.', '\\.')));
  for (const name of ['Microsoft Edge WebDriver', 'MSEdgeDriver']) {
    assert.match(`${name} ${version} (build)`, check);
    assert.match(`${name} ${version}`, check);
    assert.doesNotMatch(`${name} ${version}0`, check);
    assert.doesNotMatch(`${name} 159.0.4370.61`, check);
  }
});
