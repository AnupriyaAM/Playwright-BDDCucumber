import { expect } from "@playwright/test";
import { CommonActions } from "../utils/commonActions"

export class Playwright extends CommonActions {

    /**
    * Performs login action using the provided email ID and password.
    */
    async validateElementVisibility(locator: any, elementName: string) {
        try {
            const element = this.page.locator(locator);
            await this.page.waitForSelector(locator, { state: 'attached', timeout: 30000, strict: true });
            if (await element.isVisible()) {
                console.log(`${elementName} is visible as expected.`);
            } else {
                console.error(`${elementName} is not visible.`);
            }
        } catch (error) {
            console.error(`Error validating visibility of ${elementName}: ${error}`);
        }
    }

    /**
    * Retrieves the inner text of the specified element.
    * 
    * @param {string} locator - The locator for the element.
    * @returns {Promise<string>} - The inner text of the element.
    */
    async getInnerText(locator: string): Promise<string> {
        return await this.page.locator(locator).innerText();
    }

    /**
    * Retrieves the text content of the specified element.
    * 
    * @param {string} locator - The locator for the element.
    * @returns {Promise<string | null | any>} - The text content of the element, or null if none is found.
    */
    async getTextContent(locator: string): Promise<string | null | any> {
        return await this.page.locator(locator).textContent();
    }

    /**
    * Waits for a specific element to be attached to the DOM.
    * 
    * @param {string} locator - The locator for the element to wait for.
    * @param {string} name - A descriptive name for the element (not used in this function but could be useful for logging).
    */
    protected async waitSelector(locator: string, name?: string | "Element") {
        await this.page.waitForSelector(locator, { timeout: 30000, state: "attached" });
    }

    /**
    * Verifies that a given locator's inner text contains an expected substring.
    * @param locator - Selector used to find the element.
    * @param expectedTextSubstring - Text expected to be included in the element's inner text.
    */
    async verification(locator: string, expectedTextSubstring: string) {
        const element = this.page.locator(locator);
        const text = await element.innerText();
        console.log(text);
        expect(text).toContain(expectedTextSubstring);
    }

    /**
    * Waits for the loading spinner to disappear from the page.
    */
    async spinnerDisappear(): Promise<void> {
        await this.wait('minWait');
        const spinner = this.page.locator("//div[@class='slds-spinner_container slds-grid']");
        await expect(spinner).toHaveCount(0);
        console.log("expected element is disabled");
    }

    /**
    * Waits for a specified duration based on the wait type provided.
    * 
    * @param {'minWait' | 'mediumWait' | 'maxWait'} waitType - The type of wait duration ('minWait', 'mediumWait', or 'maxWait').
    */
    async wait(waitType: 'minWait' | 'mediumWait' | 'maxWait') {
        try {
            switch (waitType) {
                case 'minWait':
                    await this.page.waitForTimeout(3000);
                    break;
                case 'mediumWait':
                    await this.page.waitForTimeout(5000);
                    break;
                case 'maxWait':
                    await this.page.waitForTimeout(10000);
                    break;
                default:
                    console.log("Invalid wait type provided.");
                    throw new Error(`Invalid wait type: ${waitType}`);
            }
        } catch (error) {
            console.error("Error during wait:", error);
        }
    }

    /**
    * Saves the current browser context's storage state to a specified file path.
    * 
    * @param {string} path - The file path where the storage state will be saved.
    */
    async storeState(path: string): Promise<void> {
        try {
            await this.context.storageState({ path });
            console.log(`Storage state saved to: ${path}`);
        } catch (error) {
            console.error(`Failed to save storage state to: ${path}`, error);
        }
    }
}