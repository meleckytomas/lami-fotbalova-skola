const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '..');
const output = '/tmp/lami-qa';
fs.mkdirSync(output, { recursive: true });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.ttf': 'font/ttf' };
const server = http.createServer((req, res) => {
  const name = path.join(root, decodeURIComponent(req.url.split('?')[0] === '/' ? '/index.html' : req.url.split('?')[0]));
  if (!name.startsWith(root + '/')) { res.writeHead(403).end(); return; }
  fs.readFile(name, (error, data) => {
    if (error) { res.writeHead(404).end(); return; }
    res.writeHead(200, { 'Content-Type': types[path.extname(name)] || 'application/octet-stream' }); res.end(data);
  });
});
(async () => {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}/`;
  let browser;
  try {
    browser = await chromium.launch({ headless: true, channel: 'chrome' });
    const context = await browser.newContext({ viewport: { width: 1440, height: 1024 } });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(base);
    await page.evaluate(() => {
      localStorage.setItem('lami-progress', JSON.stringify({ xp: 4500, totalStars: 75, totalGoals: 321, bestStreak: 10, rewards: ['first-goal', 'blue-red-shirt', 'captain'], selectedShirt: 'blue-red-shirt', skills: { addition: { correct: 40, total: 50 } } }));
    });
    await page.reload();
    assert.equal(await page.evaluate(() => state.progress.totalGoals), 321);
    assert.equal(await page.evaluate(() => state.progress.academy.goals), 0);
    assert.equal(await page.evaluate(() => currentShirt().id), 'blue-red-shirt');
    await page.screenshot({ path: `${output}/home-desktop.png`, fullPage: true });
    await page.locator('[data-action="setup"]').first().click();
    await page.locator('[data-subject="math"]').click();
    await page.selectOption('#topic-choice', 'm3-shapes');
    assert.equal(await page.locator('[data-length="10"]').count(), 0);
    assert.equal(await page.locator('[data-length="7"]').count(), 0);
    await page.selectOption('#topic-choice', 'm3-remainder');
    await page.locator('[data-action="start"]').click();
    await page.screenshot({ path: `${output}/match-desktop.png`, fullPage: true });
    const original = await page.evaluate(() => state.questions.map(questionKey));
    assert.equal(new Set(original).size, original.length);
    const goalBefore = await page.evaluate(() => {
      const rect = document.querySelector('.ball').getBoundingClientRect();
      return { x: rect.x, y: rect.y };
    });
    const correctAnswer = await page.evaluate(() => String(state.question.correctAnswer));
    await page.locator('[data-answer]').filter({ hasText: correctAnswer }).first().click();
    await page.waitForTimeout(500);
    const goalDuring = await page.evaluate(() => {
      const rect = document.querySelector('.ball').getBoundingClientRect(); return { x: rect.x, y: rect.y };
    });
    assert(goalDuring.y < goalBefore.y - 10, 'ball must fly toward goal');
    await page.screenshot({ path: `${output}/shot-desktop.png`, fullPage: true });
    await page.waitForFunction(() => state.phase === 'resolved');
    await page.reload();
    await page.locator('[data-action="resume"]').click();
    assert.equal(await page.evaluate(() => state.goals), 1);
    assert.equal(await page.locator('.attempts .scored').count(), 1);
    assert.equal(await page.evaluate(() => state.isLocked), true);
    await page.locator('[data-action="next"]').click();
    const wrong = await page.evaluate(() => state.question.options.find((v) => !sameAnswer(v, state.question.correctAnswer)));
    await page.locator('[data-answer]').filter({ hasText: String(wrong) }).first().click();
    await page.waitForFunction(() => state.phase === 'resolved');
    assert.equal(await page.locator('.field').getAttribute('class').then((v) => v.includes('save-shot')), true);
    await page.screenshot({ path: `${output}/saved-shot-desktop.png`, fullPage: true });
    assert.equal(await page.locator('.attempts .caught').count(), 1);
    while (await page.evaluate(() => state.screen === 'match')) {
      if (await page.evaluate(() => state.phase === 'ready')) {
        const answer = await page.evaluate(() => String(state.question.correctAnswer));
        await page.locator('[data-answer]').filter({ hasText: answer }).first().click();
        await page.waitForFunction(() => state.phase === 'resolved');
      }
      await page.locator('[data-action="next"]').click();
    }
    assert.equal(await page.evaluate(() => state.progress.totalGoals), 325);
    assert.equal(await page.evaluate(() => state.progress.academy.goals), 4);
    assert.equal(await page.locator('.result .scored').count(), 4);
    await page.screenshot({ path: `${output}/result.png`, fullPage: true, animations: 'disabled' });
    await page.reload();
    assert.equal(await page.evaluate(() => state.progress.totalGoals), 325);
    assert.equal(await page.evaluate(() => state.progress.history.length), 1);
    assert.equal(await page.evaluate(() => state.progress.activeMatch), null);
    for (const grade of [2, 3]) {
      await page.locator('[data-action="setup"]').first().click();
      await page.locator(`[data-grade="${grade}"]`).click();
      const subjects = await page.evaluate(() => SUBJECTS.map((s) => s.id));
      for (const subject of subjects) {
        await page.locator(`[data-subject="${subject}"]`).click();
        await page.locator('[data-action="start"]').click();
        assert.equal(await page.evaluate(() => state.screen), 'match', `${grade}: ${subject} opens match`);
        assert.equal(await page.evaluate(() => state.questions.every((q) => q.grade === state.grade)), true);
        assert.equal(await page.evaluate(() => new Set(state.questions.map(questionKey)).size === state.questions.length), true);
        await page.locator('[data-action="setup"]').first().click();
      }
    }
    await page.locator('[data-action="curriculum"]').first().click();
    await page.locator('[data-curriculum-subject="music"]').click();
    const activityButton = page.locator('[data-open-activity]').first();
    const activityId = await activityButton.getAttribute('data-open-activity');
    await activityButton.click();
    await page.locator('dialog [data-complete-activity]').click();
    assert.equal(await page.evaluate(() => state.progress.academy.activities), 1);
    await page.locator(`[data-open-activity="${activityId}"]`).click();
    assert.equal(await page.locator('dialog [data-complete-activity]').isDisabled(), true);
    await page.locator('.dialog-close').click();
    await page.evaluate(() => {
      state.progress.dailyCompletions[`${currentDateKey()}:3`] = true;
      state.progress.dailyCompletions[`${currentDateKey()}:2`] = true;
      state.grade = 3;
    });
    assert.equal(await page.evaluate(() => getDailyChallenge().done), true);
    await page.evaluate(() => { state.grade = 2; });
    assert.equal(await page.evaluate(() => getDailyChallenge().done), true);
    await page.evaluate(() => { state.grade = 3; state.mode = 'math'; state.topic = 'all'; });
    await page.locator('[data-action="curriculum"]').first().click();
    await page.locator('[data-curriculum-subject="czech"]').click();
    await page.screenshot({ path: `${output}/curriculum-desktop.png`, fullPage: true });
    await page.locator('[data-grade="2"]').click();
    assert.equal(await page.evaluate(() => state.grade), 2);
    const grade2Topic = await page.evaluate(() => window.LamiCurriculum.topics.find((t) => t.grade === 2 && t.mode === 'czech').id);
    await page.locator(`[data-train-topic="${grade2Topic}"]`).click();
    assert.equal(await page.evaluate(() => state.questions.every((q) => q.grade === 2)), true);
    await page.locator('[data-action="home"]').first().click();
    await page.locator('[data-action="trophies"]').click();
    await page.screenshot({ path: `${output}/rewards-desktop.png`, fullPage: true });
    await page.locator('[data-action="history"]').click();
    await page.screenshot({ path: `${output}/history-desktop.png`, fullPage: true });
    await page.evaluate(() => { const parsed = window.LamiStorage.parseBackup(JSON.stringify({format:'lami-backup',version:2,progress:state.progress})); state.progress=window.LamiStorage.merge(state.progress,parsed); });
    assert.equal(await page.evaluate(() => state.progress.totalGoals), 325);
    for (const width of [390, 768]) {
      await page.setViewportSize({ width, height: 844 });
      for (const screen of ['home', 'setup', 'curriculum', 'trophies', 'history']) {
        await page.locator(`[data-action="${screen}"]`).first().click();
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${screen} overflow at ${width}`);
        assert(await page.locator('nav button, .score-pill, .kickoff, .subject-button:visible').evaluateAll(nodes =>
          nodes.every(node => node.getBoundingClientRect().left >= 0 && node.getBoundingClientRect().right <= innerWidth)
        ), `${screen} off-screen control at ${width}`);
        await page.screenshot({ path: `${output}/${screen}-${width}.png`, fullPage: true });
      }
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator('[data-action="setup"]').click();
    await page.locator('[data-grade="3"]').click();
    await page.selectOption('#subject-choice', 'english');
    await page.locator('[data-action="start"]').click();
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'mobile match overflow');
    await page.screenshot({ path: `${output}/match-mobile.png`, fullPage: true });
    await page.locator('[data-answer]').first().click();
    await page.waitForFunction(() => state.phase === 'resolved');
    await page.screenshot({ path: `${output}/shot-mobile.png`, fullPage: true });
    const fieldImage = await page.locator('.field').screenshot();
    const { PNG } = require('pngjs');
    const pixels = PNG.sync.read(fieldImage);
    let green = 0, light = 0, colours = new Set();
    for (let i = 0; i < pixels.data.length; i += 16) {
      const [r, g, b] = pixels.data.subarray(i, i + 3);
      if (g > r * 1.2 && g > b * 1.1) green++;
      if (r > 200 && g > 200 && b > 200) light++;
      colours.add(`${r >> 4},${g >> 4},${b >> 4}`);
    }
    assert(green > 100 && light > 40 && colours.size > 60, 'stadium must render green pitch, net and varied audience pixels');
    const position = await page.evaluate(() => {
      const b = document.querySelector('.ball').getBoundingClientRect(), g = document.querySelector('.goal').getBoundingClientRect();
      return { ball: { x: b.x, y: b.y, w: b.width, h: b.height }, goal: { x: g.x, y: g.y, w: g.width, h: g.height } };
    });
    assert(position.ball.x >= position.goal.x - 15 && position.ball.x <= position.goal.x + position.goal.w, 'ball ends near goal');
    await page.evaluate(() => {
      state.progress.academy.stars = 240;
      state.progress.academy.goals = 600;
      state.progress.academy.matches = 100;
      state.progress.academy.activities = 30;
      state.progress.academy.subjects = SUBJECTS.slice(0,8).map((s) => s.id);
      unlockRewards();
      state.progress.selectedShirt = 'academy-shirt-legend';
      state.progress.selectedStadium = 7;
      saveProgress();
    });
    await page.reload();
    assert.equal(await page.evaluate(() => currentShirt().id), 'academy-shirt-legend');
    assert.equal(await page.evaluate(() => currentStadiumIndex()), 7);
    assert.equal(await page.evaluate(() => ACADEMY_SHIRTS.every(([id]) => state.progress.rewards.includes(`academy-shirt-${id}`))), true);
    assert.equal(await page.evaluate(() => state.progress.rewards.includes('captain')), true);
    assert.equal(await page.evaluate(() => state.progress.academy.activities), 30);
    assert.equal(errors.length, 0, errors.join('\n'));
    console.log(JSON.stringify({ success: true, screenshots: output, runtimeErrors: errors, retainedGoals: 325, position }, null, 2));
    await context.close();
  } finally {
    if (browser) await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }
})().catch((error) => { console.error(error); process.exitCode = 1; });
