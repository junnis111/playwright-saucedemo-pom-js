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

test.describe("Checkout Page Validation", () => {
    let loginPageObj;
    let productPageObj;
    let cartPageObj;
    let checkoutPageObj;
    let checkoutOverviewPageObj;
    test.beforeEach(async ({ page }) => {
        loginPageObj = new LoginPage(page)
        productPageObj = new ProductPage(page)
        cartPageObj = new cartPage(page)
        checkoutPageObj = new CheckoutPage(page)
        checkoutOverviewPageObj = new CheckoutOverviewPage(page)

        await page.goto(BASEURL);
        await loginPageObj.login(USERNAME, PASSWORD);
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
        await productPageObj.addSpecificProductToCart(productsToCart)
        await productPageObj.clickOnCartLink()
        await cartPageObj.checkout()
        await checkoutPageObj.fillCheckoutDetails(checkoutData.firstName, checkoutData.lastName, checkoutData.postalCode)
        await checkoutPageObj.clickonContinue()
    })

    test("Validate UI Elements", async ({page}) =>{
        const getUiElements = await checkoutOverviewPageObj.getCheckoutOverviewElements()
        
        await expect(getUiElements.pageInfo).toBeVisible()
        await expect(getUiElements.cancelButton).toBeVisible()
        await expect(getUiElements.finishButton).toBeVisible()
    })

    test("Validate cancel button functionality", async ({page})=>{
        await checkoutOverviewPageObj.clickCancel();
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    })

    test("Validate item total calculation", async ({page})=>{
        const overviewProducts = await checkoutOverviewPageObj.getOverviewProducts()
        
        const calculatedTotal = overviewProducts.reduce((sum , {price}) => sum + parseFloat(price.replace("$" , "")) ,0)

        const UiItemTotal = await checkoutOverviewPageObj.getItemTotal()
        
        expect(calculatedTotal).toBe(UiItemTotal)
    })

    test("Validate final total (ItemTotal + Tax)", async ({page}) =>{
        const itemTotal = await checkoutOverviewPageObj.getItemTotal();
        const tax = await checkoutOverviewPageObj.getTax();
        const finalTotal = await checkoutOverviewPageObj.getTotal();

        const expectedFinalTotal = itemTotal + tax
        await expect(finalTotal).toBe(expectedFinalTotal)

    })

})    