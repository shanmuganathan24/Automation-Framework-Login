import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) {
        super(page);

        // Locators configured for the staging Chainex login page with standard fallbacks
        this.username = page.locator('#email')
            .or(page.getByTestId('components-auth-auth-login-email'))
            .or(page.getByPlaceholder(/enter the email/i))
            .or(page.getByLabel(/email/i))
            .or(page.getByLabel(/username/i));

        this.password = page.locator('#password')
            .or(page.getByTestId('components-auth-password'))
            .or(page.getByPlaceholder(/enter the password/i))
            .or(page.getByLabel(/password/i));

        this.loginButton = page.getByTestId('login-submit')
            .or(page.getByRole('button', { name: /login/i }))
            .or(page.locator('button[type="submit"]'));
    }

    async goto() {
        await this.page.goto('/authLogin');
    }

    async login(user: string, pass: string) {
        await this.username.fill(user);
        await this.password.fill(pass);
        await this.loginButton.click();
    }
}
