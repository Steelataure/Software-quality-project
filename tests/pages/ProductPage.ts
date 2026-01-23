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
        // 1. Gérer les popups éventuelles
        const closePopup = this.page.locator('.didomi-dismiss-button, .close-modal, #close-newsletter').first();
        if (await closePopup.isVisible()) {
            await closePopup.click().catch(() => { });
        }

        // 2. Sélectionner une taille si nécessaire
        // Sur Ekosport, les tailles sont souvent dans des boutons ou des éléments de liste
        const sizeSelectors = [
            'button.product-variation-item:not(.disabled)',
            '.list-size li:not(.disabled)',
            '.size-selector button:not(:disabled)'
        ];

        for (const selector of sizeSelectors) {
            const size = this.page.locator(selector).filter({ visible: true }).first();
            if (await size.isVisible()) {
                await size.click();
                await this.page.waitForTimeout(500); // Petit délai pour l'activation du bouton
                break;
            }
        }

        // 3. Cliquer sur le bouton AJOUTER
        const addBtn = this.page.locator('button[id*="add-to-cart"], button:has-text("AJOUTER"), .btn-add-to-cart').filter({ visible: true }).first();
        await addBtn.waitFor({ state: 'visible', timeout: 5000 });
        await addBtn.click();
    }

    async verifyOnProductPage() {
        await expect(this.productTitle).toBeVisible();
    }
}
