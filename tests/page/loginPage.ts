import { Page, expect } from '@playwright/test';
import { BasePage } from './basePage';
import { USERS, MESSAGES } from '../testData/constants';

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  //Locator
  username = this.page.getByRole('textbox', { name: 'Username' });
  password = this.page.getByRole('textbox', { name: 'Password' });
  loginBtn = this.page.getByRole('button', { name: 'Login' });
  errorMsg = this.page.locator('.alert.alert-danger');
  emtyUserMsg = this.page.locator('#username ~ span.help-block');
  emtyPassMsg = this.page.locator('#password ~ span.help-block');

  async login(username: string, password: string) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginBtn.click();
  }

  async expectError(message: string) {
    await expect(this.errorMsg).toContainText(message);
  }

  async expectEmtyUser(message: string) {
    await expect(this.emtyUserMsg).toContainText(message);
  }

  async expectEmtyPass(message: string) {
    await expect(this.emtyPassMsg).toContainText(message);
  }

  async expectRedirectToAccount(page: Page) {
    await expect(page).toHaveURL('/account');
  }

  async expectStayOnLogin(page: Page) {
    await expect(page).toHaveURL('/login');
  }
}