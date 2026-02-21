import {test, expect, chromium} from '@playwright/test';

test('Task 3 – Checkout Process', async ({ }) => {
    const browser =await chromium.launch({headless:false});
    const context =await browser.newContext();
    const page=await context.newPage();
    // Sayta daxil ol
    await page.goto('https://www.saucedemo.com/');
    //  Login
    await page.locator('[data-test="username"]').click();
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').click();
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    // Məhsulu səbətə əlavə et
    await page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();
    // Cart səhifəsinə keç
    await page.locator('[data-test="shopping-cart-link"]').click();
    // Checkout kliklə
    await page.locator('[data-test="checkout"]').click();
    // First Name, Last Name, Zip Code doldur
    await page.locator('[data-test="firstName"]').click();
    await page.locator('[data-test="firstName"]').fill('Nicat');
    await page.locator('[data-test="lastName"]').click();
    await page.locator('[data-test="lastName"]').fill('Alverdiyev');
    await page.locator('[data-test="postalCode"]').click();
    await page.locator('[data-test="postalCode"]').fill('0202');
    // Continue kliklə
    await page.locator('[data-test="continue"]').click();
    // Total qiymətin göründüyünü yoxla
    const totalLabel = page.locator('.summary_total_label');
    await expect(totalLabel).toBeVisible();
    // Finish kliklə
    await page.locator('[data-test="finish"]').click();

    // “Thank you for your order” mesajını assert et
    const completeMessage = page.locator('.complete-header');
    await expect(completeMessage).toHaveText('Thank you for your order!');// exact match


    await page.pause();
    await context.close();
    await browser.close();
});