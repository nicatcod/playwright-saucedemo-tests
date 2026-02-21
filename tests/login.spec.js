import {test, expect, chromium} from '@playwright/test';


test('Positive Login - Task 1', async ({ }) => {
    const browser =await chromium.launch({headless:false});
    const context =await browser.newContext();
    const page=await context.newPage();
    await page.goto('https://www.saucedemo.com/');
    // Username və password hissesi
    await page.locator('[data-test="username"]').click();
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').click();
    await page.locator('[data-test="password"]').fill('secret_sauce');
    // Login
    await page.locator('[data-test="login-button"]').click();
    // URL-in /inventory.html olduğunu yoxla
    await expect(page).toHaveURL(/.*inventory.html/);
    // Səhifədə məhsulların göründüyünü yoxla
    const products = page.locator('.inventory_item');
    const count = await products.count();
    expect(count).toBeGreaterThan(0);
    await page.pause();
    await context.close();
    await browser.close();
});