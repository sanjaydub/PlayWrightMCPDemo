// pages/GitHubRepositoriesPage.js
class GitHubRepositoriesPage {
  /**
   * @param {import('@playwright/test').Page} page
   * @param {string} username
   */
  constructor(page, username = 'sanjaydub') {
    this.page = page;
    this.reposUrl = `https://github.com/${username}?tab=repositories`;
    this.repoListSelector = 'li[itemprop="owns"] div.d-inline-block.mb-1 h3 a';
  }

  async goto() {
    await this.page.goto(this.reposUrl, { timeout: 5000 });
    await this.page.waitForSelector(this.repoListSelector, { timeout: 5000 });
  }

  async getRepositories() {
    return this.page.$$eval(this.repoListSelector, els => els.map(el => el.textContent.trim()));
  }
}

module.exports = { GitHubRepositoriesPage };
