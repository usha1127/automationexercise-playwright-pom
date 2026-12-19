import { Page, Locator } from '@playwright/test';
export class ProductsPage {
    readonly page: Page;
    readonly heading: Locator;
    readonly viewProductLink: Locator;
    constructor(page: Page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'All Products' });
        this.viewProductLink = page.getByRole('link', { name: 'View Product' });
    }

    async gotoProductPage() {
        await this.page.route('**/*', async (route) => {
            const url = route.request().url();
            if (
                url.includes('googleads') ||
                url.includes('doubleclick') ||
                url.includes('googlesyndication') ||
                url.includes('adservice')
            ) {
                await route.abort();
            } else {
                await route.continue();
            }
        });
        await this.page.goto('/products');
    }

    async viewProductByName(productName: string) {
        const productCard = this.page.locator('.product-image-wrapper', { hasText: productName });
        await productCard.getByRole('link', { name: 'View Product' }).click();
        await this.page.waitForURL('**/product_details/**');
        await this.page.waitForLoadState('load');
    }
}