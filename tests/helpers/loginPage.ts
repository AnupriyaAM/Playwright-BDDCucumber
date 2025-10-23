import { selectors } from "../utils/locators"
import path from 'path';
import { Playwright } from "./playwright";

export class LoginPage extends Playwright {

    /**
    * Performs login action using the provided email ID and password.
    */
    async loginDetails() {
        await this.interactWithElement("XPATH", selectors.login.usernameField, "fill", selectors.loginDetails.userName);
        await this.interactWithElement("XPATH", selectors.login.PwdField, "fill", selectors.loginDetails.password);
        await this.interactWithElement("XPATH", selectors.login.continue_submit, "click");
    }

   /**
   * Validates that the user has successfully logged into Salesforce and saves the authenticated browser storage state for reuse in future tests.
   */
    async validateloginSuccess() {
        await this.page.waitForLoadState('load');
        await this.wait('mediumWait')
        await this.validateElementVisibility(".slds-icon-waffle", "App Launcher"); // Verify app launcher is visible
        await this.storeState("tests/logins/salesforceLogin.json")
    }
}
