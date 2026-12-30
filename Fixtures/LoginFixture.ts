import { test as base } from "@playwright/test";
import { LoginPage } from "../Pages/LoginPage";


type loginFixType = {
    loginFix: LoginPage
}

export const loginFixture = base.extend<loginFixType>({
    loginFix: async ({ page }, use) => {
        const loginPage = new LoginPage(page)
        await use(loginPage)
    }

})