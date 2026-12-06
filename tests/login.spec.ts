import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import users from '../test-data/users.json';

test('valid user can login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(users.validUser.email, process.env.TEST_USER_PASSWORD!);
    await expect (page.getByText(`Logged in as ${users.validUser.name}`)).toBeVisible();

});
