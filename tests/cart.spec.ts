import { expect } from "@playwright/test";
import { loginFixture } from "../Fixtures/LoginFixture";
import { checkProductDetails, InventoryClass } from "../Pages/InventoryPage";
import LoginData from "../testData/LoginData";
import { cartClass } from "../Pages/CartPage";



loginFixture.beforeEach(async ({ loginFix, page }) => {
    await page.goto('/')
    await loginFix.login(LoginData.validUser.username, LoginData.validUser.password)
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
    await page.getByRole('button', { name: 'Add to cart' }).first().click()
    await expect(page.locator('.shopping_cart_badge')).toBeVisible()
    await page.locator('.shopping_cart_link').click()
    await expect(page).toHaveURL('https://www.saucedemo.com/cart.html')

})

loginFixture('testing cart page @smoke', async ({ page }) => {
    const cartPage = new cartClass(page)
    await cartPage.checkProducts()
})

loginFixture('testing remove feature @regression', async ({ page }) => {
    const cartPage = new cartClass(page)
    await cartPage.checkRemoveBtn()
})