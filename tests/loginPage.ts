import { Locator, Page } from '@playwright/test';

export type LoginData = {
  mobileNumber: string;
  code: string;
  nic: string;
  pin: string[];
};

export class OnboardingPage {
  readonly page: Page;
  readonly getStartedButton: Locator;
  readonly mobileNumberInput: Locator;
  readonly checkboxImage: Locator;
  readonly continueButton: Locator;
  readonly codeInput: Locator;
  readonly nicInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.getStartedButton = page.locator('button:has-text("Get Started")');
    this.mobileNumberInput = page.getByRole('textbox', { name: 'Enter mobile number*' });
    this.checkboxImage = page.getByRole('img', { name: 'checkbox' });
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.codeInput = page.getByRole('textbox', { name: 'Enter the code*' });
    this.nicInput = page.getByRole('textbox', { name: 'Enter the NIC number*' });
  }

  async navigate() {
    await this.page.context().addInitScript(() => {
      window.sessionStorage.setItem('oneapp_token', 'f65924db-4df6-4afe-be8d-df82ad4f6390-735151381217580');
      window.sessionStorage.setItem('device_id', '53F7986F-4B8B-4097-849B-62FBEB6748A4');
      window.sessionStorage.setItem('channel', 'one_app');
    });

    await this.page.goto('https://genie-web-stg.finpal.lk/onboarding/onboarding', {
      waitUntil: 'networkidle',
    });

    await this.page.locator('text=Loading...').waitFor({ state: 'hidden', timeout: 60000 });
    await this.getStartedButton.waitFor({ state: 'visible', timeout: 60000 });
  }

  async submitLogin(data: LoginData) {
    await this.getStartedButton.click();
    await this.mobileNumberInput.fill(data.mobileNumber);
    await this.checkboxImage.click();
    await this.continueButton.click();
    await this.codeInput.fill(data.code);
    await this.nicInput.fill(data.nic);
    await this.continueButton.click();
    await this.continueButton.click();
    for (const digit of data.pin) {
      await this.page.getByRole('button', { name: digit }).click();
    }
  }
}
