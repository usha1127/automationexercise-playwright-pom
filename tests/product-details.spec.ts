import { test, expect } from '@playwright/test';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
import { ProductsPage } from '../pages/ProductsPage';
test('Clicking on view product tile of a product shows the product details', async ({ page }) => {
    const productPage = new ProductsPage(page);
    const productDetailsPage = new ProductDetailsPage(page);

    await productPage.gotoProductPage();
    await productPage.viewProductByName('Blue Top');
    await expect(productDetailsPage.productName).toHaveText('Blue Top');
    await expect(productDetailsPage.productPrice).toHaveText('Rs. 500');
    await expect(productDetailsPage.addToCartButton).toBeVisible();
});