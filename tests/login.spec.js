import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/loginPage';
import {BASEURL, USERNAME, PASSWORD} from '../utils/envConfig';

test("Login with valid credentials", async({page}) =>{
    const login = new LoginPage(page);
    await page.goto(BASEURL);
    await login.login(USERNAME, PASSWORD);
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
})