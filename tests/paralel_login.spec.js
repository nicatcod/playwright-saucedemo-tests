import { test, expect } from '@playwright/test';

const users = [
    { username: 'standard_user', password: 'secret_sauce' },
    { username: 'problem_user', password: 'secret_sauce' }
];

test.describe.parallel('Parallel Login Tests', () => {
    for (const user of users) {
        test(`Login with ${user.username}`, async ({ page }) => {
            await page.goto('https://www.saucedemo.com/');
            await page.fill('[data-test="username"]', user.username);
            await page.fill('[data-test="password"]', user.password);
            await page.click('[data-test="login-button"]');

            await expect(page).toHaveURL(/.*inventory.html/);

            const products = page.locator('.inventory_item');
            const count = await products.count();
            expect(count).toBeGreaterThan(0);

            await page.pause(); // inspect üçün
        });
    }
});