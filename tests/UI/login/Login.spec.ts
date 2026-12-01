import { test, expect } from '../../../src/fixtures/baseFixture';


test.describe('Login Tests', () => {

    test('Valid user login', async ({ page, loginPage }) => {

        await page.goto('/authLogin');

        const email = process.env.USER_EMAIL!;
        const password = process.env.USER_PASSWORD!;

        await loginPage.login(email, password);

        // Verification after login attempt
        // await expect(page).toHaveURL(/dashboard/i);
    });

});

