import { Page, Locator, expect } from '@playwright/test';

export class ProductPage {
    readonly page: Page;
    readonly addToCartButton: Locator;
    readonly productTitle: Locator;

    constructor(page: Page) {
        this.page = page;
        // "AJOUTER" button
        this.addToCartButton = page.locator('button, a').filter({ hasText: /AJOUTER/i }).first();
        this.productTitle = page.locator('h1');
    }

    async addToCart() {
        await this.addToCartButton.click();
    }

    async verifyOnProductPage() {
        await expect(this.productTitle).toBeVisible();
    }
}
