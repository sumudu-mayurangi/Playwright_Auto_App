import { test, expect } from '@playwright/test';
import { OnboardingPage } from './loginPage';
import loginData from './loginData.json';

test('login onboarding flow', async ({ page }) => {
  const onboardingPage = new OnboardingPage(page);
  await onboardingPage.navigate();
  await onboardingPage.submitLogin(loginData.login);
  await expect(page).toHaveURL(/onboarding/);
});
