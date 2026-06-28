import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login-page';
import { BASEURL, USERNAME, PASSWORD } from '../utils/env-config';
import { ProductPage } from '../pages/product-page';
import { loginLocators } from '../locators/login-locators';
import { productPageLocators } from '../locators/product-page-locators';
import { productsToCart } from '../test-data/products'
import { cartPage } from '../pages/cart-page';
import { checkoutData } from '../test-data/checkout-data';
import { CheckoutPage } from '../pages/checkout-page';
import { checkoutPageLocators } from '../locators/checkout-page-locators';
import { error } from 'node:console';
import { CheckoutOverviewPage } from '../pages/checkout-overview-page';
import { checkoutOverviewLocators } from '../locators/checkout-overview-locators';
import {products} from '../test-data/products'
import { OrderCompletePage } from '../pages/order-complete-page';

test.describe("Order Complete Page Validation", () => {
    let loginPageObj;
    let productPageObj;
    let cartPageObj;
    let checkoutPageObj;
    let checkoutOverviewPageObj;
    let orderCompletePageObj;
    test.beforeEach(async ({ page }) => {
        loginPageObj = new LoginPage(page)
        productPageObj = new ProductPage(page)
        cartPageObj = new cartPage(page)
        checkoutPageObj = new CheckoutPage(page)
        checkoutOverviewPageObj = new CheckoutOverviewPage(page)
        orderCompletePageObj = new OrderCompletePage(page)

        await page.goto(BASEURL);
        await loginPageObj.login(USERNAME, PASSWORD);
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
        await productPageObj.addSpecificProductToCart(productsToCart)
        await productPageObj.clickOnCartLink()
        await cartPageObj.checkout()
        await checkoutPageObj.fillCheckoutDetails(checkoutData.firstName, checkoutData.lastName, checkoutData.postalCode)
        await checkoutPageObj.clickonContinue()
        await checkoutOverviewPageObj.clickFinish()
    })

     test("Validate UI Elements", async ({page}) =>{
        const getUiElements = await orderCompletePageObj.getPageElements()
        
        await expect(getUiElements.pageInfo).toBeVisible()
        await expect(getUiElements.successMessage).toBeVisible()
        await expect(getUiElements.backHomeButton).toBeVisible()
    })

    test("Validate the success message", async ({page}) =>{
        const message = await orderCompletePageObj.getsuccessMsgText()
        await expect(message).toBe("Thank you for your order!")
    })

    test("Validate back to home button", async ({page}) =>{
        await orderCompletePageObj.clickOnBackHomeButton()
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    })


})    