import { Page, Locator, expect } from '@playwright/test';

export class ProfilePage {
  readonly page: Page;
  readonly userNameSection: Locator;
  readonly logoutButton: Locator;
  readonly authenticationRequiredMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userNameSection = page.locator('.profile-wrapper');
    this.logoutButton = page.getByRole('button', { name: 'Logout' });
    this.authenticationRequiredMessage = page.locator('text=Currently you are not logged into the Book Store application');
  }

  async expectPageVisible() {
    await expect(this.userNameSection).toBeVisible();
    await expect(this.logoutButton).toBeVisible();
  }

  async expectLoggedInUser(expectedUserName: string) {
    await this.expectPageVisible();
    await expect(this.userNameSection).toContainText(expectedUserName);
  }

  async logout() {
    await expect(this.logoutButton).toBeVisible();
    await this.logoutButton.click();
  }

  async expectProfileAccessDenied() {
    await expect(this.authenticationRequiredMessage).toBeVisible();
  }
}
