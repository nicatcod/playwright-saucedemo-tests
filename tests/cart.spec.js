import {test, expect, chromium} from '@playwright/test';

test('Məhsul Səbətə Əlavə Etmə - Task 2', async ({}) => {
    const browser =await chromium.launch({headless:false});
    const context =await browser.newContext();
    const page=await context.newPage();
    await page.goto('https://www.saucedemo.com/');
    // Login
    await page.locator('[data-test="username"]').click();
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').click();
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    // Add to cart
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    // Cart ikonundakı rəqəmi yoxla (1 olmalıdır)
    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toHaveText('1');
    // Cart səhifəsinə keç
    await page.click('[data-test="shopping-cart-link"]');
    // Məhsulun səbətdə olduğunu assert et
    const cartItem = page.locator('.cart_item');
    const itemCount = await cartItem.count();
    expect(itemCount).toBeGreaterThan(0);
     await page.pause();
    await context.close();
    await browser.close();

});