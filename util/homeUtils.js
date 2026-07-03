import { HomeLocator } from '../pages/homeLocator.js';
import ConsentUtils from './consentUtils.js';
import { expect } from '@playwright/test';

export default class HomeUtils {
    constructor(page) {
        this.page = page;
        this.homeLocator = new HomeLocator(page);
        this.consentUtils = new ConsentUtils(page);
    }

    async navigateToHome() {
        await this.page.goto('https://automationexercise.com/');
        await this.consentUtils.acceptConsentIfPresent();
    }

    async verifyPageTitle() {
        await expect(this.page).toHaveTitle('Automation Exercise');
    }
}