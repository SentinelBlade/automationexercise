import { test } from '../fixtures/automationExerciseFixtures.js';
import { expect } from '@playwright/test';


test('navigate to home page and verify title', async ({ homeUtils }) => {
    await homeUtils.navigateToHome();
    await homeUtils.verifyPageTitle();
});

test('verify top nav logo is visible', async ({ homeUtils, topNavUtils }) => {
    await homeUtils.navigateToHome();
    await topNavUtils.verifyLogoVisible();
});

