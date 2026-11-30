// Accepts a Playwright Page. All backend and execution traffic is mocked.
// Never creates real accounts, submissions, contests, or payments.
export async function runBrowserSmoke(browserPage, screenshotDirectory) {
  const qa = browserPage;
  const origin = 'http://127.0.0.1:5173';
  const checks = [];
  const calls = [];
  const errors = [];
  const assert = (value, message) => { if (!value) throw new Error(message); };
  const user = { _id: '507f1f77bcf86cd799439011', name: 'Demo Coder', username: 'demo', email: 'demo@example.test', role: 'master', subscriptionPlan: 'Gladiator', createdAt: '2025-01-01', contestHistory: [] };
  let session = user;
  let badPrice = false;
  const problem = {
    _id: '507f1f77bcf86cd799439012', slug: 'two-sum', title: 'Two Sum', difficulty: 'Easy',
    description: 'Given an array of integers, return indices of the two numbers that add up to a target.',
    tags: ['array', 'hash-table'], companyTags: ['google'], isPublished: true, isPremium: false,
    score: 100, timeLimit: 2, memoryLimit: 128000,
    starterCode: [{ language: 'python', code: 'def twoSum(nums, target):\n    return [0, 1]' }],
    driverCode: [], signature: { functionName: 'twoSum', returnType: 'int[]', parameters: [{ name: 'nums', type: 'int[]' }] },
    testCases: [{ _id: 'sample-1', input: '[2,7,11,15]\n9', expectedOutput: '[0,1]', isSample: true }],
    constraints: ['2 <= nums.length <= 10000'],
  };
  const contest = {
    _id: '507f1f77bcf86cd799439013', slug: 'weekly', title: 'Weekly Challenge',
    startTime: new Date(Date.now() - 60000).toISOString(), endTime: new Date(Date.now() + 3600000).toISOString(),
    duration: 60, isRegistered: true, visibility: 'PUBLIC', createdBy: user,
    problems: [{ problem, score: 100 }], participants: 12,
  };
  const sockets = new Map();
  const scheduledContest = { ...contest, slug: 'scheduled', startTime: new Date(Date.now() + 3600000).toISOString(), endTime: new Date(Date.now() + 7200000).toISOString() };
  const onPageError = error => errors.push(error.message);
  qa.on('pageerror', onPageError);
  await qa.unrouteAll({ behavior: 'ignoreErrors' });
  const handleBackendRequest = async route => {
    const request = route.request();
    const url = new URL(request.url());
    const p = url.pathname;
    const headers = { 'access-control-allow-origin': origin, 'access-control-allow-credentials': 'true', 'access-control-allow-headers': 'content-type', 'access-control-allow-methods': 'GET,POST,PATCH,DELETE,OPTIONS' };
    if (p === '/socket.io/') {
      const id = url.searchParams.get('sid');
      if (!id) {
        const sid = 'mock-' + sockets.size;
        sockets.set(sid, { messages: [], connected: false });
        return route.fulfill({ body: '0' + JSON.stringify({ sid, upgrades: [], pingInterval: 25000, pingTimeout: 20000 }), contentType: 'text/plain', headers });
      }
      const socket = sockets.get(id);
      if (!socket) return route.fulfill({ status: 400 });
      if (request.method() === 'POST') {
        for (const packet of (request.postData() || '').split('\x1e')) {
          if (packet === '40') { socket.connected = true; socket.messages.push('40' + JSON.stringify({ sid: id })); }
          if (packet.startsWith('42')) {
            const [event, payload] = JSON.parse(packet.slice(2));
            calls.push({ method: 'SOCKET', path: event, body: payload });
            if (event === 'run_code') socket.messages.push('42' + JSON.stringify(['run_result', { status: 'Accepted', results: [{ input: '[2,7,11,15]\n9', expectedOutput: '[0,1]', actualOutput: '[0,1]', status: 'Passed' }] }]));
          }
        }
        return route.fulfill({ body: 'ok', contentType: 'text/plain', headers });
      }
      for (let i = 0; !socket.messages.length && i < 20; i++) await new Promise(resolve => setTimeout(resolve, 20));
      return route.fulfill({ body: socket.messages.splice(0).join('\x1e') || '2', contentType: 'text/plain', headers });
    }
    if (url.origin === origin && !p.startsWith('/api/')) return route.continue();
    if (!p.startsWith('/api/')) return route.abort();
    const endpoint = p.slice(4);
    const body = request.postData() ? JSON.parse(request.postData()) : null;
    calls.push({ method: request.method(), path: endpoint, body, query: url.search });
    if (request.method() === 'OPTIONS') return route.fulfill({ status: 204, headers });
    let data = [];
    if (endpoint === '/user/getcurrentuser') return route.fulfill(session ? { json: session, headers } : { status: 401, json: { message: 'Sign in required' }, headers });
    if (endpoint === '/auth/login' || endpoint === '/auth/signup') { session = user; return route.fulfill({ json: user, headers }); }
    if (endpoint === '/auth/verifyotp') return route.fulfill({ json: { resetToken: 'a'.repeat(64) }, headers });
    if (endpoint === '/auth/sendotp' || endpoint === '/auth/resetpassword') return route.fulfill({ json: { message: 'Done' }, headers });
    if (endpoint === '/problems' || endpoint === '/problems/admin/all') {
      if (url.searchParams.get('search') === 'failure') return route.fulfill({ status: 503, json: { message: 'Temporarily unavailable' }, headers });
      data = url.searchParams.get('search') === 'nomatch' ? [] : [problem];
    } else if (endpoint === '/tags/problems') data = ['array', 'hash-table', 'string'];
    else if (endpoint === '/tags/companies') data = ['google'];
    else if (endpoint === '/problems/two-sum' || endpoint === '/problems/admin/two-sum') data = problem;
    else if (endpoint === '/problems/two-sum/testcases') data = problem.testCases;
    else if (endpoint === '/contests') data = { live: [contest], upcoming: [], past: [] };
    else if (endpoint === '/contests/weekly') data = contest;
    else if (endpoint === '/contests/scheduled') data = scheduledContest;
    else if (endpoint.endsWith('/ranking')) data = { rankings: [], isFinalized: false };
    else if (endpoint.startsWith('/user/profile') || endpoint.startsWith('/user/public')) data = { user, stats: { heatmap: [], recent: [], contestHistory: [], totalSolved: 0, easy: 0, medium: 0, hard: 0, superHard: 0 } };
    else if (endpoint === '/community/posts' || endpoint.startsWith('/community/search')) data = { posts: [], hasNextPage: false };
    else if (endpoint === '/roadmap') data = [{ roadmapId: 'foundation', title: 'DSA Foundations', description: 'Build the fundamentals.' }];
    else if (endpoint === '/roadmap/foundation') data = { template: { sheet: { title: 'DSA Foundations', topicOrder: [] }, topics: {}, subTopics: {}, questions: {} }, progress: { solved: {}, bookmarked: {}, stats: {} } };
    else if (endpoint === '/interview/room-test') data = { role: 'interviewer', problem, code: problem.starterCode[0].code, language: 'python' };
    else if ((endpoint === '/submissions' || endpoint === '/contest-submissions') && request.method() === 'POST') data = { submissionId: 'submission-test' };
    else if (endpoint.includes('submission-test')) data = { _id: 'submission-test', status: 'Accepted', language: 'python', createdAt: new Date().toISOString(), results: [] };
    else if (endpoint === '/payment/create-order') data = { orderId: 'order-test', keyId: 'test_key', currency: 'INR', amount: badPrice ? 4990000 : 49900 };
    else if (endpoint.startsWith('/admin/')) return route.fulfill({ json: [], headers });
    return route.fulfill({ json: { success: true, data }, headers });
  };
  await qa.route('https://*/api/**', handleBackendRequest);
  await qa.route('https://*/socket.io/**', handleBackendRequest);
  await qa.route('http://localhost:5000/api/**', handleBackendRequest);
  await qa.route('http://localhost:5000/socket.io/**', handleBackendRequest);
  const navigate = async pathname => {
    await qa.goto(origin + pathname, { waitUntil: 'domcontentloaded' });
    await qa.locator('#main-content').waitFor();
  };
  const screenshot = async name => { if (screenshotDirectory) { await qa.evaluate(async () => { window.scrollTo(0, 0); if (document.activeElement instanceof HTMLElement) document.activeElement.blur(); await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))); }); await qa.screenshot({ path: screenshotDirectory + '/' + name + '.png', fullPage: true }); } };
  try {
    await navigate('/practice');
    await qa.getByRole('link', { name: 'Two Sum', exact: true }).waitFor();
    await qa.getByRole('textbox', { name: 'Search problems' }).fill('nomatch');
    await qa.getByText('No matching problems', { exact: true }).waitFor();
    await qa.getByRole('textbox', { name: 'Search problems' }).fill('failure');
    await qa.getByText('Problems couldn’t load', { exact: true }).waitFor();
    await qa.getByRole('button', { name: 'Reset', exact: true }).click();
    await qa.getByRole('link', { name: 'Two Sum', exact: true }).waitFor();
    checks.push('Practice search, empty state, failed request, and reset');
    await qa.setViewportSize({ width: 1800, height: 1125 });
    await screenshot('practice-desktop');
    for (const [pathname, endpoint] of [['/problem/two-sum', '/submissions'], ['/contest/weekly/problem/two-sum', '/contest-submissions']]) {
      await navigate(pathname);
      await qa.getByRole('button', { name: 'Run', exact: true }).waitFor();
      await qa.locator('.cm-editor').waitFor();
      for (let i = 0; ![...sockets.values()].some(s => s.connected) && i < 50; i++) await new Promise(resolve => setTimeout(resolve, 20));
      await qa.getByRole('button', { name: 'Run', exact: true }).click();
      await qa.getByText('Sample Cases Passed!', { exact: true }).waitFor();
      const sent = qa.waitForRequest(request => new URL(request.url()).pathname === '/api' + endpoint && request.method() === 'POST');
      await qa.getByRole('button', { name: 'Submit', exact: true }).click();
      const request = await sent;
      const submitted = JSON.parse(request.postData());
      assert(submitted.code.includes('twoSum'), pathname + ': lost editor contents');
      if (endpoint === '/contest-submissions') assert(submitted.slug === 'weekly' && submitted.problemSlug === 'two-sum', 'Contest submission lost contest context');
      else assert(submitted.slug === 'two-sum', 'Practice submission lost problem slug');
      await qa.getByText('Solution accepted!', { exact: true }).waitFor({ timeout: 10000 });
      checks.push(pathname + ': Run via socket and Submit via correct API');
      if (endpoint === '/submissions') {
        await screenshot('workspace-desktop'); await qa.setViewportSize({ width: 390, height: 844 }); await screenshot('workspace-mobile');
        assert(await qa.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Workspace overflows on mobile');
      }
    }
    await qa.setViewportSize({ width: 1800, height: 1125 });
    for (const pathname of ['/contests', '/contest/weekly', '/contest/weekly/ranking', '/roadmaps', '/roadmap/foundation', '/community', '/interview', '/profile/demo', '/editprofile', '/contest/create-private', '/contest/edit-private/scheduled', '/admin/problems', '/admin/problems/create', '/admin/problems/edit/two-sum', '/admin/contests/create', '/admin/contests/edit/scheduled', '/admin/roadmap', '/admin/dashboard']) {
      await navigate(pathname);
      await qa.locator('#main-content h1').first().waitFor({ timeout: 10000 });
      assert(!(await qa.getByRole('heading', { name: 'This page couldn’t load' }).count()), pathname + ': render error');
      assert(new URL(qa.url()).pathname === pathname, pathname + ': redirected unexpectedly');
      checks.push(pathname + ': rendered');
      if (['/contests', '/community', '/profile/demo', '/admin/problems/create', '/roadmaps', '/interview'].includes(pathname)) {
        await screenshot(pathname.slice(1).replaceAll('/', '-'));
        await qa.setViewportSize({ width: 390, height: 844 });
        assert(await qa.evaluate(() => document.documentElement.scrollWidth <= innerWidth), pathname + ': mobile overflow');
        await screenshot(pathname.slice(1).replaceAll('/', '-') + '-mobile');
        await qa.setViewportSize({ width: 1800, height: 1125 });
      }
    }
    await qa.addInitScript(() => {
      if (location.pathname === '/interview/room-test') navigator.mediaDevices.getUserMedia = async () => { throw new Error('Test camera permission denied'); };
    });
    await navigate('/interview/room-test');
    await qa.locator('.cm-editor').waitFor();
    await screenshot('interview-desktop');
    await qa.getByRole('button', { name: 'System Design', exact: true }).click();
    await qa.locator('.tl-container').waitFor({ timeout: 20000 });
    await screenshot('whiteboard-desktop');
    checks.push('Interview workspace and lazy whiteboard work without camera access');
    await navigate('/premium');
    await qa.evaluate(() => {
      window.__checkoutOpened = 0;
      window.Razorpay = class {
        constructor(options) { this.options = options; }
        on() {}
        open() {
          window.__checkoutOpened++;
          this.options.handler({ razorpay_order_id: 'order-test', razorpay_payment_id: 'pay-test', razorpay_signature: 'test-only' });
        }
      };
    });
    await qa.getByRole('button', { name: 'Choose Warrior' }).waitFor();
    await screenshot('premium-desktop');
    badPrice = true;
    await qa.getByRole('button', { name: 'Choose Warrior' }).click();
    await qa.getByRole('alert').filter({ hasText: 'checkout price' }).waitFor();
    assert(await qa.evaluate(() => window.__checkoutOpened) === 0, 'Opened checkout with a mismatched amount');
    badPrice = false;
    await qa.getByRole('button', { name: 'Choose Warrior' }).click();
    await qa.getByText('Payment received. Your plan will activate after provider confirmation.', { exact: false }).waitFor();
    checks.push('Checkout rejects wrong amounts and acknowledges provider verification');
    session = null;
    await navigate('/admin/problems');
    await qa.getByRole('heading', { name: 'Welcome back', exact: true }).waitFor();
    checks.push('Unauthenticated protected routes redirect to sign in');
    await navigate('/forget');
    await qa.getByLabel('Email address', { exact: true }).fill('demo@example.test');
    await qa.getByRole('button', { name: 'Send verification code' }).click();
    await qa.getByLabel('Verification code', { exact: true }).fill('123456');
    await qa.getByRole('button', { name: 'Verify code', exact: true }).click();
    await qa.getByLabel('New password', { exact: true }).fill('Example123!');
    await qa.getByLabel('Confirm password', { exact: true }).fill('Example123!');
    await qa.getByRole('button', { name: 'Update password', exact: true }).click();
    await qa.getByRole('heading', { name: 'Welcome back', exact: true }).waitFor();
    assert(calls.some(call => call.path === '/auth/resetpassword' && call.body?.resetToken === 'a'.repeat(64)), 'Password reset lost its verified token');
    checks.push('Password reset carries its verified token');
    await qa.setViewportSize({ width: 390, height: 844 });
    await screenshot('login-mobile');
    assert(await qa.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Login overflows on mobile');
    await navigate('/');
    await qa.getByRole('heading', { name: 'Less scrolling. More solving.' }).waitFor();
    const logo = qa.locator('header img[alt="Ranbhoomi"]').first();
    assert(await logo.evaluate(img => img.complete && img.naturalWidth > 0), 'Original logo did not load');
    await qa.locator('summary').filter({ hasText: 'Can I start for free?' }).click();
    assert(await qa.locator('details[open]').count() === 1, 'FAQ did not expand');
    await qa.getByLabel('Preview language').selectOption('JavaScript');
    await qa.getByRole('tab', { name: 'Result', exact: true }).click();
    await qa.getByText('Expected result', { exact: true }).waitFor();
    await qa.getByRole('button', { name: 'Open navigation' }).click();
    assert(await qa.locator('#mobile-navigation').getByRole('link', { name: 'Contests', exact: true }).count() === 1, 'Mobile navigation lost a primary link');
    await qa.keyboard.press('Escape');
    assert(await qa.locator('#mobile-navigation').count() === 0, 'Escape did not close mobile navigation');
    await screenshot('home-mobile');
    assert(await qa.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Home overflows on mobile');
    await qa.setViewportSize({ width: 1800, height: 1125 });
    await screenshot('home-desktop');
    checks.push('Desktop and mobile layout screenshots');
    assert(!errors.length, 'Browser errors: ' + errors.join('; '));
    return { passed: checks.length, checks, errors };
  } catch (error) {
    await screenshot('failure');
    error.message += '\nAt ' + qa.url() + '\nCompleted checks: ' + checks.join(', ') + '\nBrowser errors: ' + errors.join('; ');
    throw error;
  } finally {
    qa.off('pageerror', onPageError);
    await qa.unrouteAll({ behavior: 'ignoreErrors' });
    await qa.goto(origin, { waitUntil: 'domcontentloaded' });
  }
}
