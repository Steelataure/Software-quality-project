import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly loginForm: Locator;
    readonly emailInput: Locator;

    constructor(page: Page) {
        this.page = page;
        this.loginForm = page.locator('form'); // General form for now
        this.emailInput = page.locator('input[type="email"], input[name="login"], input[id*="email"]');
    }

    async checkLoginForm() {
        await expect(this.emailInput.first()).toBeVisible();
    }
}
