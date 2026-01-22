import { Page, Locator } from '@playwright/test';

export class HomePage {
    readonly page: Page;
    readonly searchInput: Locator;
    readonly acceptCookiesButton: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) {
        this.page = page;
        // Update selectors based on Ekosport structure
        // Using generic selectors that are robust or ID based if available
        this.acceptCookiesButton = page.getByRole('button', { name: 'Accepter & Fermer' });
        this.searchInput = page.locator('input[type="text"]').first(); // Often the first input in header
        // Or specifically for ekosport based on exploration
        // this.searchInput = page.locator('#search-input'); 

        // Based on previous exploration:
        // "AJOUTER" button exists. 
        // "S'identifier" for login.
        this.loginButton = page.getByText("S'identifier");
    }

    async navigate() {
        await this.page.goto('https://www.ekosport.fr/');
    }

    async acceptCookies() {
        if (await this.acceptCookiesButton.isVisible()) {
            await this.acceptCookiesButton.click();
        }
    }

    async search(term: string) {
        // According to browser exploration
        // Step 27 used index 15 for input "skis" and pressed enter.
        // Let's try to be more specific if possible, or use a broad strategy like "search" placeholder
        const searchBox = this.page.getByPlaceholder('Rechercher', { exact: false }).or(this.page.locator('input[type="search"]')).or(this.page.locator('.search-input'));
        await searchBox.first().fill(term);
        await searchBox.first().press('Enter');
    }

    async goToLogin() {
        await this.loginButton.click();
    }
}
