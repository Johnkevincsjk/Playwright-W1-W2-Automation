import { expect } from "@playwright/test";
import { loginFixture } from "../Fixtures/LoginFixture";
import LoginData from "../testData/LoginData";
import { checkProductDetails, InventoryClass } from "../Pages/InventoryPage";


loginFixture.beforeEach(async ({ loginFix, page }) => {
    await page.goto('/')
    await loginFix.login(LoginData.validUser.username, LoginData.validUser.password)
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
})

loginFixture('testing product visible @smoke', async ({ page }) => {
    const inventory = new InventoryClass(page)
    await inventory.checkProduct()

})

loginFixture('testing Sorting A-Z @regression', async ({ page }) => {
    const inventory = new InventoryClass(page)
    await inventory.sortingProductBy_AZ()
})

loginFixture('Sorting by price low to high', async ({ page }) => {
    const inventory = new InventoryClass(page)
    await inventory.sortingbyPriceLowToHigh()
})

loginFixture('Sorting testing by price High to low', async ({ page }) => {
    const inventory = new InventoryClass(page)
    await inventory.sortingbyPriceHightoLow()
})

loginFixture('Sorting z-a order', async ({ page }) => {
    const inventory = new InventoryClass(page)
    await inventory.sortingZ_A()
})

loginFixture('checking the productdetails @regression',async({page})=>{
    const checkProd = new checkProductDetails(page)
    await checkProd.selectProduct()
})

loginFixture('Checking add-to-cart Button @regression',async({page})=>{
    const checkProd = new checkProductDetails(page)
    await checkProd.addCart()
})