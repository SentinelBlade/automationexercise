export class AccountCreatedLocator {
    constructor(page) {
        this.page = page;
        this.pageHeading = page.locator('[data-qa="account-created"]');
        this.continueButton = page.locator('[data-qa="continue-button"]');
    }
}