import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';
import LoginData from '../testData/LoginData';
import { loginFixture } from '../Fixtures/LoginFixture';


test.beforeEach(async ({ page }) => {
    await page.goto('/')
})

test('Verify successful login @smoke', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.login(
        LoginData.validUser.username,
        LoginData.validUser.password
    );

    await expect(page).toHaveURL(/inventory.html/);
});

test('testing invalid user login', { tag: '@regression' }, async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.login(LoginData.invalidUser.username, LoginData.invalidUser.password)
    await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service')

})

loginFixture('testing locked user @regression', async ({ loginFix, page }) => {
    await loginFix.login(LoginData.lockedUser.username, LoginData.lockedUser.password)
    await expect(page.locator('[data-test="error"]')).toBeVisible()
})

loginFixture('testing empty field for usename @regression', async ({ loginFix, page }) => {
    await loginFix.login('', LoginData.validUser.password)
    await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username is required')
})

loginFixture('testing the empty password field @regression', async ({ loginFix, page }) => {
    await loginFix.login('standard_user', '')
    await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Password is required')
})