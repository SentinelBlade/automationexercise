export class LoginLocator {
    constructor(page) {
        this.page = page;

        // Login form
        this.loginEmail = page.locator('[data-qa="login-email"]');
        this.loginPassword = page.locator('[data-qa="login-password"]');
        this.loginButton = page.locator('[data-qa="login-button"]');

        // Signup form
        this.signupName = page.locator('[data-qa="signup-name"]');
        this.signupEmail = page.locator('[data-qa="signup-email"]');
        this.signupButton = page.locator('[data-qa="signup-button"]');

        // Headings (for verification)
        this.loginHeading = page.locator('.login-form h2');
        this.signupHeading = page.locator('.signup-form h2');

        // Deleting account
        this.accountDeletedHeading = page.locator('[data-qa="account-deleted"]');
        this.continueButton = page.locator('[data-qa="continue-button"]');

        //error message for incorrect login
        this.incorrectLoginMessage = page.locator('.login-form p');
    }
}