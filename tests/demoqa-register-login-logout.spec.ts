import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/register.page';
import { LoginPage } from '../pages/login.page';
import { ProfilePage } from '../pages/profile.page';
import { generateUniqueTestCredentials } from '../fixtures/test-credentials';

const baseUrl = 'https://demoqa.com';
const credentials = generateUniqueTestCredentials();

test.describe.serial('DemoQA Book Store Register/Login/Logout', () => {
  test.beforeAll(async ({ request }) => {
    const response = await request.post(`${baseUrl}/Account/v1/User`, {
      data: {
        userName: credentials.userName,
        password: credentials.password
      }
    });

    expect([200, 201]).toContain(response.status());
  });

  test('TC-01 | registration page should show required fields and link to login', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await registerPage.goto();
    await registerPage.expectPageVisible();
    await page.screenshot({ path: 'screenshots/demoqa_register_login_logout/step-1-register-page.png', fullPage: true });
    await registerPage.backToLoginLink.click();
    await expect(page).toHaveURL(`${baseUrl}/login`);
  });

  test('TC-02 | login with the newly registered user', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.expectPageVisible();
    await loginPage.login(credentials.userName, credentials.password);
    const profilePage = new ProfilePage(page);
    await profilePage.expectLoggedInUser(credentials.userName);
    await expect(profilePage.logoutButton).toBeVisible();
    await page.screenshot({ path: 'screenshots/demoqa_register_login_logout/step-2-profile-page.png', fullPage: true });
  });

  test('TC-03 | logout ends the session and protects the profile page', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(credentials.userName, credentials.password);

    const profilePage = new ProfilePage(page);
    await profilePage.logout();
    await expect(page).toHaveURL(`${baseUrl}/login`);

    await page.goto(`${baseUrl}/profile`);
    await expect(page).toHaveURL(`${baseUrl}/profile`);
    await profilePage.expectProfileAccessDenied();
    await page.screenshot({ path: 'screenshots/demoqa_register_login_logout/step-3-logout-state.png', fullPage: true });
  });
});
