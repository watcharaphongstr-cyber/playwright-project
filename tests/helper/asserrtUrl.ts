import { Page, expect } from '@playwright/test';

export async function expectLoginSuccess(page: Page) {
  await expect(page).toHaveURL(/account/);
}