const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium } = require('playwright');
const { assetResponse } = require('./browser_assets.cjs');

test('news videos keep their display size while posters load and defer video downloads', async t => {
  const output = path.resolve(__dirname, '../public');
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage();
  const mediaRequests = [];
  let showPosters = false;
  await page.route('**/*', route => {
    const { origin, pathname } = new URL(route.request().url());
    if (origin !== 'https://news.test') return route.abort();
    if (/\.mp4$/i.test(pathname)) {
      mediaRequests.push(pathname);
      return route.abort();
    }
    if (!showPosters && pathname.startsWith('/video-posters/')) return route.abort();
    const file = assetResponse(output, pathname);
    return file ? route.fulfill(file) : route.fulfill({ status: 404 });
  });

  const videos = page.locator('video.news_video');
  const measure = () => videos.evaluateAll(elements => elements.map(video => {
    const { width, height } = video.getBoundingClientRect();
    return { width, height, ratio: video.width / video.height };
  }));
  await page.goto('https://news.test/news/');
  const before = await measure();
  assert.ok(before.some(v => v.ratio < 1) && before.some(v => v.ratio > 1));
  for (const { width, height, ratio } of before) {
    assert.ok(width > 0 && width <= 300 && height > 0 && height <= 520.1);
    assert.ok(Math.abs(width - height * ratio) < 1);
  }

  showPosters = true;
  await page.reload();
  await videos.evaluateAll(elements => Promise.all(elements.map(video => {
    const poster = new Image();
    poster.src = video.poster;
    return poster.decode();
  })));
  assert.deepEqual(await measure(), before);
  assert.deepEqual(mediaRequests, []);
});
