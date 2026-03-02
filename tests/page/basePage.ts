import { Page } from '@playwright/test';
import { URLS } from '../testData/constants';

export class BasePage {
  constructor(protected page: Page) {}
  
  async gotoLoginPage() {
    await this.page.goto(URLS.LOGIN);
  }
}