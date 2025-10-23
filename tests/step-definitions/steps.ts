import { Given, Then, When } from "@cucumber/cucumber";
import { selectors } from "../utils/locators";
import { faker } from "@faker-js/faker";
let accName:string;
let firstName:string;

Given('the user launches salesforce application', async function () {
    await this.common.loadUrl(selectors.url.url);
});

When('the user logged in and lands in salesforce homepage', async function () {
    await this.loginPage.loginDetails();
    await this.loginPage.validateloginSuccess();
});

When('the user clicks {string} from {string} and navigates to new page', async function (title:string, navigation: string) {
    if (navigation === "App launcher") {
        await this.playwright.validateElementVisibility(".slds-icon-waffle", "App Launcher")
        await this.common.interactWithElement("CLASS", selectors.appLauncher, "click");
        await this.common.interactWithElement("XPATH", "//button[text()='View All']", "click");
        // await this.common.interactWithElement("PLACEHOLDER", "Search apps or items...", "fill", "Accounts");
        await this.common.page.waitForLoadState('load');
        await this.common.interactWithElement("XPATH", selectors.accounts.appName(title), "click");
        // await this.playwright.validateElementVisibility("//mark[text()='Accounts", "Accounts")
        await this.common.interactWithElement("XPATH", selectors.search.appOrItem(title), "click");
        await this.common.interactWithElement("XPATH", "//div:text-is('New')", "click");  
          }
    else{
        await this.common.interactWithElement("XPATH", selectors.search.titleItem(title), "click");
        await this.common.page.getByText("New", {exact: true}).click();
    }
    });

Then('the user fills in the account details {string}, {string}, {string}, {string}, {string}, {string}, {string}, {string}, {string}', async function (rating: string, type: string, industry: string, ownership: string, billingStreet: string, billingCity: string, postalCode: string, billingState: string, billingCountry: string) {
    accName = faker.person.fullName();
    await this.accountPage.accountName(accName);
    await this.accountPage.ratingDropdown(rating);
    await this.accountPage.accountNumber(faker.string.numeric({ length: 8 }));
    await this.accountPage.accountType(type);
    await this.accountPage.industry(industry);
    await this.accountPage.ownerShip(ownership);
    await this.accountPage.billingStreet(billingStreet);
    await this.accountPage.billingCity(billingCity);
    await this.accountPage.postalCode(postalCode);
    await this.accountPage.billingState(billingState);
    await this.accountPage.billingCountry(billingCountry);
});

When('user clicks on save button and validate the created account', async function () {
    await this.accountPage.saveButton();
    await this.accountPage.verifiAccountName(accName)
});

Then('the user fills in the leads details {string}', async function (salutation: string) {
    firstName = faker.person.firstName();
    await this.leadsPage.salutation(salutation);
    await this.leadsPage.firstName(firstName);
    await this.leadsPage.lastName(faker.person.lastName());
    await this.leadsPage.Company(faker.person.jobArea());
});

When('user clicks on save button and validate the created lead', async function () {
    await this.accountPage.saveButton();
    await this.leadsPage.verifiTheLeadAccount(firstName)
});

Then('the user fills in the contact details {string}', async function (salutation: string) {
    firstName = faker.person.firstName();
    await this.leadsPage.salutation(salutation);
    await this.leadsPage.firstName(firstName);
    await this.leadsPage.lastName(faker.person.lastName());
});