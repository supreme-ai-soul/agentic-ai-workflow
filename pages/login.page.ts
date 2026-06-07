import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly userName: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly newUserButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userName = page.getByPlaceholder('UserName');
    this.password = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.newUserButton = page.getByRole('button', { name: 'New User' });
  }

  async goto() {
    await this.page.goto('https://demoqa.com/login', { timeout: 60000, waitUntil: 'domcontentloaded' });
  }

  async expectPageVisible() {
    await expect(this.userName).toBeVisible();
    await expect(this.password).toBeVisible();
    await expect(this.loginButton).toBeVisible();
    await expect(this.newUserButton).toBeVisible();
  }

  async login(userName: string, password: string) {
    await this.userName.fill(userName);
    await this.password.fill(password);
    await this.loginButton.click();
  }
}
