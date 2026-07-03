import { expect } from '@playwright/test';

export default class ConsentUtils {
    constructor(page) {
        this.page = page;
        this.consentButton = page.locator('.fc-button.fc-cta-consent');
    }

    async acceptConsentIfPresent() {
        try {
            await this.consentButton.waitFor({ state: 'visible', timeout: 5000 });
            await this.consentButton.click();
        } catch {
            // Consent dialog not present, continue
        }
    }
}