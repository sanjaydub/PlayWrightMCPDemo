const { chromium } = require('playwright');

(async () => {
  const assert = require('assert');
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const start = Date.now();
  await page.goto('https://github.com/sanjaydub', { timeout: 5000 });
  const loadTime = Date.now() - start;
  console.log('Page load time (ms):', loadTime);
  assert(loadTime <= 5000, 'Page load exceeded 5 seconds');

  // Check page title
  const title = await page.title();
  console.log('Page title:', title);
  assert(title && title.toLowerCase().includes('sanjaydub'), 'Page title does not include username');


  // Check for profile name (GitHub user page)
  let profileName = '';
  try {
    profileName = await page.textContent('h1 span.p-nickname', { timeout: 5000 });
    profileName = profileName?.trim();
    console.log('Profile name:', profileName);
    assert(profileName && profileName.length > 0, 'Profile name not found or empty');
  } catch (e) {
    console.log('Profile name not found:', e.message);
    throw e;
  }

  // List repository names (first 5 for demo)
  let repos = [];
  try {
    // Go to repositories tab
    await page.click('a[href$="?tab=repositories"]', { timeout: 5000 });
    await page.waitForSelector('li[itemprop="owns"]', { timeout: 5000 });
    repos = await page.$$eval('li[itemprop="owns"] div.d-inline-block.mb-1 h3 a', els => els.map(el => el.textContent.trim()));
    console.log('Repositories:', repos.slice(0, 5));
    assert(Array.isArray(repos) && repos.length > 0, 'No repositories found');
  } catch (e) {
    console.log('Repositories not found:', e.message);
    throw e;
  }
  console.log('Number of repositories:', repos.length);
  assert(repos.length > 0, 'Expected at least one repository');

  await browser.close();
})();
