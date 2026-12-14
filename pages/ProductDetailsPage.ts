import { Page, Locator } from '@playwright/test';
export class ProductDetailsPage{
    readonly page: Page;
    readonly productName: Locator;
    readonly productPrice: Locator;
    readonly addToCartButton: Locator;

    constructor(page: Page){
        this.page = page;
        this.productName = page.locator('.product-information h2');
        this.productPrice = page.locator('.product-information span span');
        this.addToCartButton = page.getByRole('button', { name : 'Add to cart'});
    }

}
