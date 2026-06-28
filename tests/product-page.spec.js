import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login-page';
import { BASEURL, USERNAME, PASSWORD } from '../utils/env-config';
import { ProductPage } from '../pages/product-page';
import { loginLocators } from '../locators/login-locators';
import { productPageLocators } from '../locators/product-page-locators';
import { productsToCart } from '../test-data/products'

test.describe("Product Page Validation", () => {
    let loginPageObj;
    let productPageObj;
    test.beforeEach(async ({ page }) => {
        loginPageObj = new LoginPage(page)
        productPageObj = new ProductPage(page)

        await page.goto(BASEURL);
        await loginPageObj.login(USERNAME, PASSWORD);
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    })

    test.only("Validate Logout Functionality", async ({ page }) => {
        await productPageObj.logout()
        await expect(page.locator(loginLocators.loginButton)).toBeVisible()
    })

    test("Validate About Page and Navigation", async ({ page }) => {
        await productPageObj.openAboutPage()
        await expect(page.locator(productPageLocators.bookDemoButton)).toBeVisible()
        await expect(page.locator(productPageLocators.tryItFree)).toBeVisible()
        await page.goBack()
        await expect(page.locator(productPageLocators.settingIcon)).toBeVisible()
    })

    test("Validate All Displayed Products", async ({ page }) => {
        await productPageObj.validateAllProductsDisplayed()
        const actualProducts = await page.locator(productPageLocators.productsName).allTextContents();

        const expectedProducts = [
            "Sauce Labs Backpack",
            "Sauce Labs Bike Light",
            "Sauce Labs Bolt T-Shirt",
            "Sauce Labs Fleece Jacket",
            "Sauce Labs Onesie",
            "Test.allTheThings() T-Shirt (Red)"
        ];

        expect(actualProducts).toEqual(expectedProducts);


    })

    test("Add First Product to Cart", async ({ page }) => {
        await productPageObj.addFirstProductToCart()
        await expect(page.locator(productPageLocators.cartBadge)).toHaveText("1");
    })

    test("Add All Products to Cart", async ({ page }) => {
        await productPageObj.addAllProductsToCart()
        await expect(page.locator(productPageLocators.cartBadge)).toHaveText("6");
    })

    test("Add Specific Product To Cart", async ({ page }) => {
        await productPageObj.addSpecificProductToCart(productsToCart)
        await expect(page.locator(productPageLocators.cartBadge)).toHaveText("3");
    })

    test("Filter by A to Z", async ({ page }) => {
        await productPageObj.filterByNameAtoZ()
        let names = await productPageObj.getProductNames()

        let sorted = [...names].sort()

        expect(names).toEqual(sorted)
    })

    test("Filter by Z to A", async ({ page }) => {
        await productPageObj.filterByNameZtoA()
        let names = await productPageObj.getProductNames()
        let sorted = [...names].sort().reverse()
        expect(names).toEqual(sorted)
    })

    test("Filter By Price Low to High", async ({ page }) => {
        await productPageObj.filterByPriceLowToHigh()
        let prices = await productPageObj.getProductPrices()
        
        let sortedPrices = [...prices].sort((a, b) => a - b)

        expect(prices).toEqual(sortedPrices)

    })

    test("Filter By Price High to Low", async ({ page }) => {
        await productPageObj.filterByPriceHighToLow()
        let prices = await productPageObj.getProductPrices()

        let sortedPrices = [...prices].sort((a, b) => b - a)

        expect(prices).toEqual(sortedPrices)
    })

}) 