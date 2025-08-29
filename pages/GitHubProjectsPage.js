// pages/GitHubProjectsPage.js
class GitHubProjectsPage {
  /**
   * @param {import('@playwright/test').Page} page
   * @param {string} username
   */
  constructor(page, username = 'sanjaydub') {
    this.page = page;
    this.projectsUrl = `https://github.com/${username}?tab=projects`;
    this.projectCardSelector = 'div[data-testid="project-card"]';
  }

  async goto() {
    await this.page.goto(this.projectsUrl, { timeout: 5000 });
    // Wait for either project cards or a message indicating no projects
    await this.page.waitForSelector('main', { timeout: 5000 });
  }

  async getProjects() {
    // Try to get project cards, fallback to empty if none
    const projects = await this.page.$$eval(this.projectCardSelector, els => els.map(el => el.textContent.trim()));
    return projects;
  }

  async hasNoProjectsMessage() {
    // Check for a message indicating no projects
    return await this.page.isVisible('text="You don’t have any projects yet"');
  }
}

module.exports = { GitHubProjectsPage };
