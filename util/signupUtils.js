import { SignupLocator } from '../pages/signupLocator.js';
import { expect } from '@playwright/test';

export default class SignupUtils {
    constructor(page) {
        this.page = page;
        this.signupLocator = new SignupLocator(page);
    }

    async verifyAccountInfoPageVisible() {
        await expect(this.signupLocator.accountInfoHeading).toBeVisible();
    }
    async verifySignupPageHeading() {
        await expect(this.signupLocator.accountInfoHeading).toHaveText('Enter Account Information');
    }
    async fillAccountInfo(user) {
        if (user.title === 'Mr') {
            await this.signupLocator.titleMr.check();
        } else {
            await this.signupLocator.titleMrs.check();
        }
        await this.signupLocator.password.fill(user.password);
        await this.signupLocator.dobDay.selectOption(user.dobDay);
        await this.signupLocator.dobMonth.selectOption(user.dobMonth);
        await this.signupLocator.dobYear.selectOption(user.dobYear);
        if (user.newsletter) await this.signupLocator.newsletter.check();
        if (user.optIn) await this.signupLocator.optIn.check();
        await this.signupLocator.firstName.fill(user.firstName);
        await this.signupLocator.lastName.fill(user.lastName);
        await this.signupLocator.company.fill(user.company);
        await this.signupLocator.address1.fill(user.address1);
        await this.signupLocator.address2.fill(user.address2);
        await this.signupLocator.country.selectOption(user.country);
        await this.signupLocator.state.fill(user.state);
        await this.signupLocator.city.fill(user.city);
        await this.signupLocator.zipcode.fill(user.zipcode);
        await this.signupLocator.mobileNumber.fill(user.mobileNumber);
    }

    async clickCreateAccount() {
        await this.signupLocator.createAccount.click();
    }

    async verifyAccountCreated() {
        await expect(this.page).toHaveURL('https://automationexercise.com/account_created');
    }
}