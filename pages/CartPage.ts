import { Page, Locator } from '@playwright/test';
export class CartPage {
    readonly page: Page;
    readonly cartRows: Locator;
    readonly proceedToCheckoutButton: Locator;
    readonly emptyCartMessage: Locator;
    constructor(page: Page) {
        this.page = page;
        this.cartRows = page.locator('#cart_info_table tbody tr');
        this.proceedToCheckoutButton = page.getByText('Proceed To Checkout');
        this.emptyCartMessage = page.getByText('Cart is empty!');
    }
    async gotoCartPage() {
        await this.page.goto('/view_cart');
    }
    getRowByProductName(productName: string) {
        return this.cartRows.filter({ hasText: productName });
    }
    async removeProductByName(productName: string) {
        const row = this.getRowByProductName(productName);
        await row.locator('.cart_delete a').click();
    }

}