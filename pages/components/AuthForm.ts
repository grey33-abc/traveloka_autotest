import { Page, expect } from "@playwright/test";
import { BasePage } from "../base/BasePage";

export class AuthForm extends BasePage {
    readonly authForm = this.page.getByTestId('auth-form');

    readonly confirmAsGuest = this.page
        .getByTestId('auth-form')
        .getByText('Browse as a guest', { exact: true });

    constructor(page: Page) {
        super(page);
    }

    async isAuthFormVisible(): Promise<boolean> {
        return await this.authForm
            .waitFor({ state: 'visible', timeout: 8000 })
            .then(() => true)
            .catch(() => false);
    }

    async clickbtnConfirmAsGuest() {
        await expect(this.confirmAsGuest).toBeVisible({ timeout: 10000 });

        await this.confirmAsGuest.scrollIntoViewIfNeeded();

        await this.confirmAsGuest.click({ force: true });

        await expect(this.authForm).toBeHidden({ timeout: 10000 });
    }

    async closeIfVisible() {
        if (await this.isAuthFormVisible()) {
            await this.clickbtnConfirmAsGuest();
        }
    }
}