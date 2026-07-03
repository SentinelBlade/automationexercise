import { TopNavLocator } from '../pages/topNavLocator.js';
import { expect } from '@playwright/test';

export default class TopNavUtils {
    constructor(page) {
        this.page = page;
        this.topNavLocator = new TopNavLocator(page);
    }

    async clickHome() {
        await this.topNavLocator.home.click();
        await expect(this.page).toHaveURL('https://automationexercise.com/');
    }

    async clickProducts() {
        await this.topNavLocator.products.click();
        await expect(this.page).toHaveURL('https://automationexercise.com/products');
    }

    async clickCart() {
        await this.topNavLocator.cart.click();
        await expect(this.page).toHaveURL('https://automationexercise.com/view_cart');
    }

    async clickSignupLogin() {
        await this.topNavLocator.signupLogin.click();
        await expect(this.page).toHaveURL('https://automationexercise.com/login');
    }

    async clickTestCases() {
        await this.topNavLocator.testCases.click();
        await expect(this.page).toHaveURL('https://automationexercise.com/test_cases');
    }

    async clickApiTesting() {
        await this.topNavLocator.apiTesting.click();
        await expect(this.page).toHaveURL('https://automationexercise.com/api_list');
    }

    async clickContactUs() {
        await this.topNavLocator.contactUs.click();
        await expect(this.page).toHaveURL('https://automationexercise.com/contact_us');
    }

    async verifyLogoVisible() {
        await expect(this.topNavLocator.logo).toBeVisible();
    }
    async verifyLoggedInAs(name) {
        await expect(this.topNavLocator.loggedInAs).toHaveText(name);
    }
    async clickDeleteAccount() {
        await this.topNavLocator.deleteAccount.click();
        await expect(this.page).toHaveURL('https://automationexercise.com/delete_account');
    }

    async clickLogout() {
        await this.topNavLocator.logout.click();
        await expect(this.page).toHaveURL('https://automationexercise.com/login');
    }
}