import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';
test ('Products page shows all products', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.gotoProductPage();
    await expect (productsPage.heading).toBeVisible();
    await expect (productsPage.viewProductLink).toHaveCount(34);
});