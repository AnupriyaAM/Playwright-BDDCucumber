import { Before, AfterStep, After, setDefaultTimeout } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page, chromium } from 'playwright';
import { setWorldConstructor, World } from '@cucumber/cucumber';
import { CommonActions } from '../utils/commonActions';
import { LoginPage } from '../helpers/loginPage';
import { Playwright } from '../helpers/playwright';
import { AccountPage } from '../pages/accountPage';
import path from 'path';
import fs from 'fs';
import { LeadsPage } from '../pages/leadsPage';
import { ContactsPage } from '../pages/contactsPage';

setDefaultTimeout(100 * 1000);
class CustomWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;

  common!: CommonActions;
  loginPage!: LoginPage;
  playwright!: Playwright;
  accountPage!: AccountPage;
  leadsPage!: LeadsPage;
  contactsPage!:ContactsPage;

  async initBrowser() {
    this.browser = await chromium.launch({
      headless: false,
      channel: 'chrome',
      args: ["--start-maximized"],
    });
    // Path for storage state
    const storageFilePath = "tests/logins/salesforceLogin.json";

    // If storage state exists, load it
    if (fs.existsSync(storageFilePath)) {
      this.context = await this.browser.newContext({
        viewport: null,
        storageState: storageFilePath
      });
      console.log('Loaded existing Salesforce session from storage state.');
    } else {
      this.context = await this.browser.newContext({
        viewport: null
      });
    }
    this.page = await this.context.newPage()

    this.common = new CommonActions(this.page, this.context);
    this.loginPage = new LoginPage(this.page, this.context);
    this.playwright = new Playwright(this.page, this.context);
    this.accountPage = new AccountPage(this.page, this.context);
    this.leadsPage = new LeadsPage(this.page, this.context);
    this.contactsPage = new ContactsPage(this.page, this.context);
  }

  async closeBrowser() {
    if (this.page) {
      await this.page.close();
    }
    if (this.browser) {
      await this.browser.close();
    }
  }

}

setWorldConstructor(CustomWorld);

Before(async function () {
  await this.initBrowser();
})

AfterStep(async function () {
  await this.page.screenshot({ path: `screenshot/screenshot ${new Date().getMilliseconds()}.png` });
})

After(async function () {
  await this.closeBrowser();
})