import { test, expect } from '@playwright/test';
import { ProductsPage} from '../pages/ProductsPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
import { CartPage } from '../pages/CartPage';

test('adding product to cart displays the item in the cart', async({ page }) => {
    const productsPage = new ProductsPage(page);
    const productDetailsPage = new ProductDetailsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.gotoProductPage();
    await productsPage.viewProductByName('Winter Top');
    await productDetailsPage.addToCart();
    await productDetailsPage.viewCart();

    const row = cartPage.getRowByProductName('Winter Top');
    await expect (row).toBeVisible();
    await expect (row).toContainText('Rs. 600');
    await expect(cartPage.cartRows).toHaveCount(1);
    await expect(cartPage.proceedToCheckoutButton).toBeVisible();

});
test('removing an item from cart, shows empty cart message', async({ page }) => {
    const productsPage = new ProductsPage(page);
    const productDetailsPage = new ProductDetailsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.gotoProductPage();
    await productsPage.viewProductByName('Winter Top');
    await productDetailsPage.addToCart();
    await productDetailsPage.viewCart();

    await cartPage.removeProductByName('Winter Top');
    await expect(cartPage.emptyCartMessage).toBeVisible();
    await expect(cartPage.cartRows).toHaveCount(0);
});