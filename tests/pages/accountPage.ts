import { expect } from "@playwright/test"
import { selectors } from "../utils/locators"
import { Playwright } from "../helpers/playwright";

export class AccountPage extends Playwright {

    /**
     * Fills the account name input field with the provided value.
     *
     * @param {string} value - The account name to enter into the input field.
     */
    async accountName(value: string) {
        await this.interactWithElement("XPATH", selectors.accounts.accountNameInput, "fill", value);
    }

    /**
     * Selects a value from the account rating dropdown.
     * @param {string} data - The value to select from the rating dropdown.
     */
    async ratingDropdown(data: string) {
        await this.interactWithElement("XPATH", selectors.accounts.ratingDDBtn, "click");
        await this.interactWithElement("XPATH", selectors.accounts.dropdownValueSelector(data), "click");
    }

    /**
     * Fills the account number input field with the provided value.
     * @param {string} data - The account number to enter into the input field.
     */
    async accountNumber(data: string) {
        await this.interactWithElement("XPATH", selectors.accounts.accountNumberInput, "fill", data);
    }

    /**
     * Selects a value from the account type dropdown.
     * @param {string} data - The account type to select.
     */
    async accountType(data: string) {
        await this.interactWithElement("XPATH", selectors.accounts.accountTypeDDBtn, "click");
        await this.interactWithElement("XPATH", selectors.accounts.dropdownValueSelector(data), "click");

    }
    /**
     * Selects a value from the industry dropdown.
     * @param {string} data - The industry to select.
     */
    async industry(data: string) {
        await this.interactWithElement("XPATH", selectors.accounts.industryDDBtn, "click");
        await this.interactWithElement("XPATH", selectors.accounts.dropdownValueSelector(data), "click");

    }
    /**
     * Selects a value from the ownership dropdown.
     * @param {string} data - The ownership type to select.
     */
    async ownerShip(data: string) {
        await this.interactWithElement("XPATH", selectors.accounts.ownershipDDBtn, "click");
        await this.interactWithElement("XPATH", selectors.accounts.dropdownValueSelector(data), "click");

    }

    /**
     * Fills the billing street input field with the provided value.
     * @param {string} data - The billing street to enter.
     */
    async billingStreet(data: string) {
        await this.interactWithElement("XPATH", selectors.accounts.billingStreetInput, "fill", data);

    }

    /**
     * Fills the billing city input field with the provided value.
     * @param {string} value - The billing city to enter.
     */
    async billingCity(value: string) {
        await this.interactWithElement("XPATH", selectors.accounts.billingCityInput, "fill", value);

    }

    /**
     * Fills the postal code input field with the provided value.
     * @param {string} value - The postal code to enter.
     */
    async postalCode(value: string) {
        await this.interactWithElement("XPATH", selectors.accounts.postalCodeInput, "fill", value);

    }

    /**
     * Fills the billing state input field with the provided value.
     *
     * @param {string} value - The billing state to enter.
     */
    async billingState(value: string) {
        await this.interactWithElement("XPATH", selectors.accounts.billingStateInput, "fill", value);

    }

    /**
     * Fills the billing country input field with the provided value.
     * @param {string} value - The billing country to enter.
     */
    async billingCountry(value: string) {
        await this.interactWithElement("XPATH", selectors.accounts.billingCountryInput, "fill", value);
    }

    /**
     * Clicks the save button to save the account details.
     */
    async saveButton() {
        await this.interactWithElement("XPATH", selectors.accounts.saveBtn, "click");
    }

    /**
     * Verifies that the account name matches the expected value. Retrieves the account name text, and asserts it contains the expected value.
     *
     * @param {string} value - The expected account name.
     */
    async verifiAccountName(value: string) {
        await this.spinnerDisappear()
        await this.validateElementVisibility(selectors.accounts.verificationText, "Account Name")
        const accountName = await this.getInnerText(selectors.accounts.verificationText)
        console.log(accountName);
        expect(accountName).toContain(value)

    }
}