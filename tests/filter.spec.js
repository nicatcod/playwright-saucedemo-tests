import {test, expect, chromium} from '@playwright/test';

test('Task 4 – Filter Low to High', async ({})=> {
    const browser =await chromium.launch({headless:false});
    const context =await browser.newContext();
    const page=await context.newPage();
    // 1️⃣ Sayta daxil ol
    await page.goto('https://www.saucedemo.com/');

    // 2️⃣ Login
    await page.fill('[data-test="username"]', 'standard_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');

    // 3️⃣ Filter dropdown-dan "Price (low to high)" seç
    await page.selectOption('[data-test="product-sort-container"]', 'lohi');

    // 4️⃣ Bütün qiymətləri götür
    const prices = await page.locator('.inventory_item_price').allTextContents();

    // 5️⃣ Qiymətləri number formatına çevir
    const numericPrices = prices.map(price =>
        parseFloat(price.replace('$', ''))
    );

    // 6️⃣ Qiymətlərin artan sıra ilə olub olmadığını yoxla
    const sortedPrices = [...numericPrices].sort((a, b) => a - b);

    expect(numericPrices).toEqual(sortedPrices);

    await page.pause();
    await context.close();
    await browser.close();
});