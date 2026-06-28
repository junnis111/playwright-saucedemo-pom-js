import { loginLocators } from '../locators/login-locators'

export class LoginPage {
    constructor(page) {
        this.page = page
    }
    async login(username, password) {
        await this.page.locator(loginLocators.userNameInput).fill(username);
        await this.page.locator(loginLocators.passwordInput).fill(password);
        await this.page.locator(loginLocators.loginButton).click();
    }
}