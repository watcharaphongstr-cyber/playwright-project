import { test, expect } from '@playwright/test';
import { LoginPage } from './page/loginPage';

test('success', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto('/login');
  await loginPage.login('autoTest','asd123123')
  
  // Expect a title "to contain" a substring.
  await expect(page).toHaveURL(/account/);
});

test('failed', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto('/login');
  await loginPage.login('autoTest','asd123123')
});

