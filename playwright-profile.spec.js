// playwright-profile.spec.js
const { test, expect } = require('@playwright/test');
const { GitHubProfilePage } = require('./pages/GitHubProfilePage');
const { GitHubRepositoriesPage } = require('./pages/GitHubRepositoriesPage');
const { GitHubProjectsPage } = require('./pages/GitHubProjectsPage');

// Data-driven test cases: array of profiles to check
const profiles = [
  { username: 'sanjaydub', expectedInTitle: 'sanjaydub' },
//  { username: 'microsoft', expectedInTitle: 'microsoft' },
  // Add more profiles as needed
];

test.describe('GitHub profile page checks (POM, Data-driven)', () => {
  for (const profile of profiles) {
    test(`Profile: ${profile.username}`, async ({ page }) => {
      const profilePage = new GitHubProfilePage(page, profile.username);
      const start = Date.now();
      await profilePage.goto();
      const loadTime = Date.now() - start;
      console.log('Page load time (ms):', loadTime);
      expect(loadTime).toBeLessThanOrEqual(5000);

      // Check page title
      const title = await profilePage.getTitle();
      console.log('Page title:', title);
      expect(title.toLowerCase()).toContain(profile.expectedInTitle);

      // Check for profile name
      const profileName = await profilePage.getProfileName();
      console.log('Profile name:', profileName);
      expect(profileName).toBeTruthy();

      // Go to repositories tab and get repos
      await profilePage.gotoRepositoriesTab();
      const repos = await profilePage.getRepositories();
      console.log('Repositories:', repos.slice(0, 5));
      expect(repos.length).toBeGreaterThan(0);
      console.log('Number of repositories:', repos.length);
    });
  }
});

test.describe('GitHub repositories tab checks (POM, Data-driven)', () => {
  for (const profile of profiles) {
    test(`Repositories Tab: ${profile.username}`, async ({ page }) => {
      const reposPage = new GitHubRepositoriesPage(page, profile.username);
      await reposPage.goto();
      const repos = await reposPage.getRepositories();
      console.log('Repositories:', repos.slice(0, 5));
      expect(Array.isArray(repos)).toBeTruthy();
      expect(repos.length).toBeGreaterThan(0);
      console.log('Number of repositories:', repos.length);
    });
  }
});

test.describe('GitHub projects tab checks (POM, Data-driven)', () => {
  for (const profile of profiles) {
    test(`Projects Tab: ${profile.username}`, async ({ page }) => {
      const projectsPage = new GitHubProjectsPage(page, profile.username);
      await projectsPage.goto();
      const projects = await projectsPage.getProjects();
      const hasNoProjects = await projectsPage.hasNoProjectsMessage();
      if (hasNoProjects) {
        console.log('No projects found for', profile.username);
        expect(projects.length).toBe(0);
      } else {
        console.log('Projects:', projects);
        expect(Array.isArray(projects)).toBeTruthy();
      }
    });
  }
});
