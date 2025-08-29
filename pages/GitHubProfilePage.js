// pages/GitHubProfilePage.js
class GitHubProfilePage {
  /**
   * @param {import('@playwright/test').Page} page
   * @param {string} username
   */
  constructor(page, username = 'sanjaydub') {
    this.page = page;
    this.profileUrl = `https://github.com/${username}`;
    this.profileNameSelector = 'h1 span.p-nickname';
    this.reposTabSelector = 'a[href$="?tab=repositories"]';
    this.repoListSelector = 'li[itemprop="owns"] div.d-inline-block.mb-1 h3 a';
  }

  async goto() {
    await this.page.goto(this.profileUrl, { timeout: 5000 });
  }

  async getTitle() {
    return this.page.title();
  }

  async getProfileName() {
    await this.page.waitForSelector(this.profileNameSelector, { timeout: 5000 });
    return (await this.page.textContent(this.profileNameSelector)).trim();
  }

  async gotoRepositoriesTab() {
    await this.page.click(this.reposTabSelector, { timeout: 5000 });
    await this.page.waitForSelector('li[itemprop="owns"]', { timeout: 5000 });
  }

  async getRepositories() {
    return this.page.$$eval(this.repoListSelector, els => els.map(el => el.textContent.trim()));
  }
}

module.exports = { GitHubProfilePage };
