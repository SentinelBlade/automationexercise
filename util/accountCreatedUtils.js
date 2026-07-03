import { expect } from "@playwright/test";
import { AccountCreatedLocator } from "../pages/accountCreatedLocator.js";

export default class AccountCreatedUtils {
    constructor(page) {
        this.page = page;
        this.accountCreatedLocator = new AccountCreatedLocator(page);
    }
    async clickContinue() {
        await this.accountCreatedLocator.continueButton.click();
    }
    async verifyPageHeading() {
        await expect(this.accountCreatedLocator.pageHeading).toBeVisible();
    }
}