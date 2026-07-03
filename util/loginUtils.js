// utilities/loginUtils.js
import { LoginLocator } from '../pages/loginLocator.js';
import { expect } from '@playwright/test';

export default class LoginUtils {
    constructor(page) {
        this.page = page;
        this.loginLocator = new LoginLocator(page);
    }

    async navigateToLoginPage() {
        await this.page.goto('https://automationexercise.com/login');
    }

    async verifyLoginPageVisible() {
        await expect(this.loginLocator.loginHeading).toHaveText('Login to your account');
        await expect(this.loginLocator.signupHeading).toHaveText('New User Signup!');
    }

    async fillSignupDetails(name, email) {
        await this.loginLocator.signupName.fill(name);
        await this.loginLocator.signupEmail.fill(email);
    }

    async clickSignup() {
        await this.loginLocator.signupButton.click();
    }

    async fillLoginDetails(email, password) {
        await this.loginLocator.loginEmail.fill(email);
        await this.loginLocator.loginPassword.fill(password);
    }

    async clickLogin() {
        await this.loginLocator.loginButton.click();
    }
    async verifyAccountDeleted() {
        await expect(this.loginLocator.accountDeletedHeading).toHaveText('Account Deleted!');
    }

    async clickContinueOnDelete() {
        await this.loginLocator.continueButton.click();
    }
    async verifyIncorrectLoginMessage() {
        await expect(this.loginLocator.incorrectLoginMessage).toHaveText('Your email or password is incorrect!');
    }
}