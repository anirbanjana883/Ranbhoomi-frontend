import { test } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { runBrowserSmoke } from './browser-smoke.mjs';

test('main routes, execution buttons, auth, and checkout retain their behavior', async ({ page }, testInfo) => {
  const directory = testInfo.outputPath('screens');
  await mkdir(directory, { recursive: true });
  const result = await runBrowserSmoke(page, directory);
  console.log(`Verified ${result.passed} browser scenarios.`);
  await testInfo.attach('browser-checks', { body: JSON.stringify(result, null, 2), contentType: 'application/json' });
});
