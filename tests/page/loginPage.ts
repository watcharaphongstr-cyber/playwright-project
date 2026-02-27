import { Page, expect } from '@playwright/test';
import { BasePage } from './basePage';

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  username = this.page.getByRole('textbox', { name: 'Username' });
  password = this.page.getByRole('textbox', { name: 'Password' });
  loginBtn = this.page.getByRole('button', { name: 'Login' });
  errorMsg = this.page.locator('.error');

  async login(username: string, password: string) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginBtn.click();
  }

  async expectError(message: string) {
    await expect(this.errorMsg).toHaveText(message);
  }
}