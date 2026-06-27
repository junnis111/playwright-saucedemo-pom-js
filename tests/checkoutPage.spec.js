import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { BASEURL, USERNAME, PASSWORD } from '../utils/envConfig';
import { ProductPage } from '../pages/productPage';
import { loginLocators } from '../locators/loginLocators';
import { productPageLocators } from '../locators/productPageLocators';
import { productsToCart } from '../test-data/products'
import { cartPage } from '../pages/cartPage';
import { checkoutData } from '../test-data/checkoutData';
import { CheckoutPage } from '../pages/checkoutPage';
import { checkoutPageLocators } from '../locators/checkoutPageLocators';
import { error } from 'node:console';

test.describe("Cart Page Validation", () => {
    let loginPageObj;
    let productPageObj;
    let cartPageObj;
    let checkoutPageObj;
    test.beforeEach(async ({ page }) => {
        loginPageObj = new LoginPage(page)
        productPageObj = new ProductPage(page)
        cartPageObj = new cartPage(page)
        checkoutPageObj = new CheckoutPage(page)

        await page.goto(BASEURL);
        await loginPageObj.login(USERNAME, PASSWORD);
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
        await productPageObj.addFirstProductToCart()
        await productPageObj.clickOnCartLink()
    })

    test("Validate Checkout page UI Elements and url", async ({ page }) => {
        await cartPageObj.checkout()
        await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html")

        const getCheckoutElements = await checkoutPageObj.getCheckoutElements()
        await expect(getCheckoutElements.pageInfo).toBeVisible()
        await expect(getCheckoutElements.cancelButton).toBeVisible()
        await expect(getCheckoutElements.continueButton).toBeVisible()
    })

    test("Validate cancel button functionality", async ({ page }) => {
        await cartPageObj.checkout()
        await checkoutPageObj.clickCancel()
        await expect(page).toHaveURL("https://www.saucedemo.com/cart.html")
    })

    test("Validate continue button functionality", async ({ page }) => {
        await cartPageObj.checkout()
        await checkoutPageObj.fillCheckoutDetails(checkoutData.firstName, checkoutData.lastName, checkoutData.postalCode)
        await checkoutPageObj.clickonContinue()
        await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html")
    })

    test("Validate the error when clicking on continue with no data", async ({ page }) => {
        await cartPageObj.checkout()
        await checkoutPageObj.clickonContinue()
        
        const error = await checkoutPageObj.getErrorMessage()
        await expect(error?.trim()).toBe("Error: First Name is required")

    })
})    