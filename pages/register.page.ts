import { Page, Locator, expect } from '@playwright/test';

export class RegisterPage {
  readonly page: Page;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly userName: Locator;
  readonly password: Locator;
  readonly registerButton: Locator;
  readonly backToLoginLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstName = page.getByPlaceholder('First Name');
    this.lastName = page.getByPlaceholder('Last Name');
    this.userName = page.getByPlaceholder('UserName');
    this.password = page.getByPlaceholder('Password');
    this.registerButton = page.getByRole('button', { name: 'Register' });
    this.backToLoginLink = page.getByRole('button', { name: 'Back to Login' });
  }

  async goto() {
    await this.page.goto('https://demoqa.com/register', { timeout: 60000, waitUntil: 'domcontentloaded' });
  }

  async expectPageVisible() {
    await expect(this.firstName).toBeVisible();
    await expect(this.lastName).toBeVisible();
    await expect(this.userName).toBeVisible();
    await expect(this.password).toBeVisible();
    await expect(this.registerButton).toBeVisible();
    await expect(this.backToLoginLink).toBeVisible();
  }
}
