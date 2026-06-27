import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { BASEURL, USERNAME, PASSWORD } from '../utils/envConfig';
import { ProductPage } from '../pages/productPage';
import { loginLocators } from '../locators/loginLocators';
import { productPageLocators } from '../locators/productPageLocators';
import { productsToCart } from '../test-data/products'
import { cartPage } from '../pages/cartPage';

test.describe("Cart Page Validation", () => {
    let loginPageObj;
    let productPageObj;
    let cartPageObj;
    test.beforeEach(async ({ page }) => {
        loginPageObj = new LoginPage(page)
        productPageObj = new ProductPage(page)
        cartPageObj = new cartPage(page)

        await page.goto(BASEURL);
        await loginPageObj.login(USERNAME, PASSWORD);
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    })

    test("Validate cart page and UI Elements", async ({ page }) => {
        await productPageObj.addFirstProductToCart();
        await productPageObj.clickOnCartLink();
        await expect(page).toHaveURL("https://www.saucedemo.com/cart.html")
        const ui = await cartPageObj.getCartPageElements()
        await expect(ui.cartTitle).toBeVisible()
        await expect(ui.shoppingCart).toBeVisible()
        await expect(ui.checkOut).toBeVisible()
    })

    test("Validate continue shopping", async ({ page }) => {
        await productPageObj.addFirstProductToCart();
        await productPageObj.clickOnCartLink();
        await cartPageObj.clickOnContinueShopping()
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");

    })

    test("Validate first product in cart page", async ({ page }) => {

        const firstProduct = await productPageObj.getFirstProductDetails()
        await productPageObj.addFirstProductToCart()
        await productPageObj.clickOnCartLink();

        const cartProducts = await cartPageObj.getCartProducts()
        await expect(cartProducts[0]).toEqual(firstProduct)

    })

    test("Validate all products added to the cart page", async ({ page }) => {
        const allProductsDetails = await productPageObj.getAllProductDetails()
        await productPageObj.addAllProductsToCart()
        await productPageObj.clickOnCartLink();

        const cartProducts = await cartPageObj.getCartProducts()
        await expect(cartProducts).toEqual(allProductsDetails)

    })

    test("Validate specific products added to the cart page", async ({ page }) => {
        const getSpecificProdctDetails = await productPageObj.getSpecificProdctDetails(productsToCart)
        await productPageObj.addSpecificProductToCart(productsToCart)
        await productPageObj.clickOnCartLink();

        const cartProducts = await cartPageObj.getCartProducts()
        await expect(cartProducts).toEqual(getSpecificProdctDetails)

    })
//Validate remove product functionality
    test("Validate specific products added to the cart page", async ({ page }) => {

        await productPageObj.addSpecificProductToCart(productsToCart)
        await productPageObj.clickOnCartLink()

        const initialProducts = await cartPageObj.getCartProducts()
        await expect(initialProducts.length).toBeGreaterThan(0)
        await cartPageObj.removeFirstCartItem()

        const updatedCartProducts = await cartPageObj.getCartProducts()
        await expect(updatedCartProducts.length).toBe(initialProducts.length-1)
    })
})    