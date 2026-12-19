import { Page, Locator } from '@playwright/test';
export class ProductDetailsPage{
    readonly page: Page;
    readonly productName: Locator;
    readonly productPrice: Locator;
    readonly addToCartButton: Locator;
    readonly viewCartLink: Locator;
    readonly continueShoppingButton: Locator;
    readonly addedMessage: Locator

    constructor(page: Page){
        this.page = page;
        this.productName = page.locator('.product-information h2');
        this.productPrice = page.locator('.product-information span span');
        this.addToCartButton = page.getByRole('button', { name : 'Add to cart'});
        this.viewCartLink = page.getByRole('link', {name : 'View Cart'});
        this.continueShoppingButton = page.getByRole('button', {name : 'Continue Shopping'});
        this.addedMessage = page.getByText('Your product has been added to cart.');
    }
    async viewCart(){
        await this.viewCartLink.click();
        await this.page.waitForURL('**/view_cart', {waitUntil : 'domcontentloaded'});
    }
    async addToCart(){
        await this.addToCartButton.click();
        await this.addedMessage.waitFor({state : 'visible'});
    }

}
