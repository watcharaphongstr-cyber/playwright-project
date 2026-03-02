import { Page, expect } from '@playwright/test';
export class UrlHelper {
  async expectLoginSuccess(page: Page) {
    await expect(page).toHaveURL(/account/);
  }

  async expectLoginFail(page: Page) {
    await expect(page).toHaveURL(/login/);
  }
}