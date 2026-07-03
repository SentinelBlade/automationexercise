import { test as base } from '@playwright/test';
import HomeUtils from '../util/homeUtils.js';
import TopNavUtils from '../util/topNavUtils.js';
import ConsentUtils from '../util/consentUtils.js';
import LoginUtils from '../util/loginUtils.js';
import SignupUtils from '../util/signupUtils.js';
import AccountCreatedUtils from '../util/accountCreatedUtils.js';

export const test = base.extend({
    consentUtils: async ({ page }, use) => {
        await use(new ConsentUtils(page));
    },
    homeUtils: async ({ page }, use) => {
        await use(new HomeUtils(page));
    },
    topNavUtils: async ({ page }, use) => {
        await use(new TopNavUtils(page));
    },
    loginUtils: async ({ page }, use) => {
        const loginUtils = new LoginUtils(page);
        await use(loginUtils);
    },
    signupUtils: async ({ page }, use) => {
        const signupUtils = new SignupUtils(page);
        await use(signupUtils);
    },
    accountCreatedUtils: async ({ page }, use) => {
        const accountCreatedUtils = new AccountCreatedUtils(page);
        await use(accountCreatedUtils);
    }
});

export { expect } from '@playwright/test';