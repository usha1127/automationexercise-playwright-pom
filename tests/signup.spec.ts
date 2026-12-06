import { test, expect } from '@playwright/test';
import { SignupPage } from '../pages/SignupPage';
import users from '../test-data/users.json';

test ('validate new user sign up flow', async ({ page }) => {
    const signupPage = new SignupPage(page);
    await signupPage.goto();
    await signupPage.signup(users.signupUser.email, users.signupUser.email);
    await expect (page.getByText('Enter Account Information')).toBeVisible();
});