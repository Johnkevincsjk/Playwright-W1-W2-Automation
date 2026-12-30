import { Page, expect } from '@playwright/test'

export class cartClass {

    constructor(private page: Page) { }
    async checkProducts() {
        await expect(this.page).toHaveURL(/cart.html/);

        await expect(this.page.locator('.inventory_item_name'))
            .toHaveText('Sauce Labs Backpack');

        await expect(this.page.locator('.inventory_item_price'))
            .toHaveText('$29.99');
    }
    async checkRemoveBtn() {
        await expect(this.page).toHaveURL(/cart.html/);
        await expect(this.page.getByRole('button', { name: 'Remove' })).toBeVisible()
        const removeButtons = this.page.getByRole('button', { name: 'Remove' });

        const count = await removeButtons.count();

        for (let i = 0; i < count; i++) {
            await removeButtons.first().click();
        }
    }
}