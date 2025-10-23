import { selectors } from "../utils/locators"
import { Playwright } from "../helpers/playwright";

export class ContactsPage extends Playwright {

    /**
     * Selects a salutation for a lead.
     * @param {string} value - The salutation to select.
     */
    public async salutation(value: string) {
        await this.interactWithElement("XPATH", selectors.leads.salutation, "click");
        await this.interactWithElement("XPATH", selectors.leads.saluationValue(value), "click");
    }

    /**
     * Fills the first name input field for a lead.
     * @param {string} value - The first name to enter.
     */
    public async firstName(value: string) {
        await this.interactWithElement("XPATH", selectors.leads.firstName, "fill", value);
    }
    /**
     * Fills the last name input field for a lead.
     * @param {string} value - The last name to enter.
     */
    public async lastName(value: string) {
        await this.interactWithElement("XPATH", selectors.leads.lastName, "fill", value);
    }

    /**
     * Fills the company input field for a lead.
     * @param {string} value - The company name to enter.
     */
    public async Company(value: string) {
        await this.interactWithElement("XPATH", selectors.leads.company, "fill", value);
    }

    /**
     * Verifies that the lead name matches the expected value.
     * @param {string} expectedValue - The expected lead name.
     */
    public async verifiTheLeadAccount(expectedValue: string) {
        await this.validateElementVisibility(selectors.leads.verificationText, "Lead Name")
        const leadName = await this.getInnerText(selectors.leads.verificationText)
        await this.verification(selectors.leads.verificationText, expectedValue);
        return leadName
    }
}