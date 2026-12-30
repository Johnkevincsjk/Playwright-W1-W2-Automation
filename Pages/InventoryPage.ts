import { expect, Page } from '@playwright/test'


export class InventoryClass {

    constructor(private page: Page) { }
    async checkProduct() {
        await expect(this.page.locator('.inventory_item')).not.toHaveCount(0);
    }

    async sortingProductBy_AZ() {
        await this.page.locator('.product_sort_container').selectOption("az")
        const collecttitles = await this.page.locator('.inventory_item_name ').allTextContents()
        const sortList = [...collecttitles].sort()
        expect(collecttitles).toEqual(sortList)
    }
    async sortingbyPriceLowToHigh() {
        await this.page.locator('.product_sort_container').selectOption('lohi');
        const priceList = await this.page.locator('.inventory_item_price').allTextContents();
        const numericPrices = priceList.map(res => Number(res.replace("$", '')));
        const sortedPrices = [...numericPrices].sort((a, b) => a - b);
        expect(numericPrices).toEqual(sortedPrices);

    }
    async sortingbyPriceHightoLow() {
        await this.page.locator('.product_sort_container').selectOption('hilo');
        const priceList = await this.page.locator('.inventory_item_price').allTextContents();
        const numericPrices = priceList.map(res => Number(res.replace("$", '')));
        const sortedPrices = [...numericPrices].sort((a, b) => b - a);
        expect(numericPrices).toEqual(sortedPrices);

    }
    async sortingZ_A() {
        await this.page.locator('.product_sort_container').selectOption('za')
        const og_list = await this.page.locator('.inventory_item_name').allTextContents()
        const sort_list = [...og_list].sort().reverse()
        await expect(sort_list).toEqual(og_list)
    }

}

export class checkProductDetails {
    constructor(private page: Page) { }

    async selectProduct() {
        await this.page.locator("#item_4_img_link").click()
        await expect(this.page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=4')
        await expect(this.page.locator('.inventory_details_name')).toHaveText('Sauce Labs Backpack')
        await expect(this.page.locator('.inventory_details_desc')).toHaveText('carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.')
        await expect(this.page.locator('.inventory_details_price')).toHaveText('$29.99')
    }
    async addCart() {
        await this.page.locator("#item_4_img_link").click()
        await expect(this.page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=4')
        await this.page.getByRole('button', { name: 'Add to cart' }).click()
        await expect(this.page.getByRole('button', { name: 'Remove' })).toHaveText('Remove')
    }

}