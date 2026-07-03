import { test } from '../fixtures/automationExerciseFixtures.js';
import { expect } from '@playwright/test';
import { UserData } from '../data/userData.js';

test('navigate to home page and verify title', async ({ homeUtils }) => {
  await homeUtils.navigateToHome();
  await homeUtils.verifyPageTitle();
});

test('verify top nav logo is visible', async ({ homeUtils, topNavUtils }) => {
  await homeUtils.navigateToHome();
  await topNavUtils.verifyLogoVisible();
});
test('test case one', async ({ homeUtils, topNavUtils, loginUtils, signupUtils, accountCreatedUtils }) => {
  await homeUtils.navigateToHome();
  await topNavUtils.verifyLogoVisible();
  await topNavUtils.clickSignupLogin();
  await loginUtils.verifyLoginPageVisible();
  await loginUtils.fillSignupDetails(UserData.userName, UserData.email);
  await loginUtils.clickSignup();
  await signupUtils.verifySignupPageHeading();
  await signupUtils.fillAccountInfo(UserData);
  await signupUtils.clickCreateAccount();
  await signupUtils.verifyAccountInfoPageVisible();
  await accountCreatedUtils.verifyAccountCreatedPageVisible();
  await accountCreatedUtils.clickContinue();
});
test('test case two', async ({ homeUtils, topNavUtils, loginUtils }) => {
  await homeUtils.navigateToHome();
  await topNavUtils.verifyLogoVisible();
  await topNavUtils.clickSignupLogin();
  await loginUtils.verifyLoginPageVisible();
  await loginUtils.fillLoginDetails(UserData.email, UserData.password);
  await loginUtils.clickLogin();
  await topNavUtils.verifyLoggedInAs(UserData.userName);
  await topNavUtils.clickDeleteAccount();
  await loginUtils.verifyAccountDeleted();
  await loginUtils.clickContinueOnDelete();
});
test('test case three', async ({ homeUtils, topNavUtils, loginUtils }) => {
  await homeUtils.navigateToHome();
  await topNavUtils.verifyLogoVisible();
  await topNavUtils.clickSignupLogin();
  await loginUtils.verifyLoginPageVisible();
  await loginUtils.fillLoginDetails("oijoijoij@sedsed.com", "oijoij@iujiu.com");
  await loginUtils.clickLogin();
  await loginUtils.verifyIncorrectLoginMessage();
});
test('test case four', async ({ homeUtils, topNavUtils }) => {