import { test} from '@playwright/test';
import { LoginPage } from './page/loginPage';
import { USERS, MESSAGES } from './testData/constants';

test('Login success with correct username and password', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.gotoLoginPage();
  await loginPage.login(USERS.USERNAME, USERS.PASSWORD);
  
  await loginPage.expectRedirectToAccount(page);//ในโจทย์บอกว่าหน้า Dashboard แต่จริงๆ ไปที่หน้า Accont
});

test('Login success with correct username and space between', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.gotoLoginPage();
  await loginPage.login(' '+USERS.USERNAME+' ', USERS.PASSWORD);
  
  await loginPage.expectRedirectToAccount(page);//ในโจทย์บอกว่าหน้า Dashboard แต่จริงๆ ไปที่หน้า Accont
});

test('Login success with correct password and space between', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.gotoLoginPage();
  await loginPage.login(USERS.USERNAME, ' '+USERS.PASSWORD+' ');
  
  await loginPage.expectRedirectToAccount(page);//ในโจทย์บอกว่าหน้า Dashboard แต่จริงๆ ไปที่หน้า Accont
});

test('Login failed with wrong password', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.gotoLoginPage();
  await loginPage.login(USERS.USERNAME, 'test');
  
  await loginPage.expectError(MESSAGES.LOGIN_FAILED);
  await loginPage.expectStayOnLogin(page);
});

test('Login failed with wrong username', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.gotoLoginPage();
  await loginPage.login('autotestt', USERS.PASSWORD);
  
  await loginPage.expectError(MESSAGES.LOGIN_FAILED);
  await loginPage.expectStayOnLogin(page);
});

test('Login failed with wrong username and password', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.gotoLoginPage();
  await loginPage.login('autotestt', 'test')
  
  await loginPage.expectError(MESSAGES.LOGIN_FAILED);
  await loginPage.expectStayOnLogin(page);
});

test('Login failed with empty username', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.gotoLoginPage();
  await loginPage.login('' ,USERS.PASSWORD);
  
  await loginPage.expectEmtyUser(MESSAGES.LOGIN_EMTY_USERNAME);
  await loginPage.expectStayOnLogin(page);
});

test('Login failed with empty password', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.gotoLoginPage();
  await loginPage.login(USERS.USERNAME,'');
  
  await loginPage.expectEmtyPass(MESSAGES.LOGIN_EMTY_PASSWORD);
  await loginPage.expectStayOnLogin(page);
});

test('Login failed with empty username and password', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.gotoLoginPage();
  await loginPage.login('','');
  
  await loginPage.expectEmtyUser(MESSAGES.LOGIN_EMTY_USERNAME);
  await loginPage.expectEmtyPass(MESSAGES.LOGIN_EMTY_PASSWORD);
  await loginPage.expectStayOnLogin(page);
});
