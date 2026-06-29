import { page } from "@playwright/test"
import { cartPageLocators } from "../locators/cart-page-locators"

export class cartPage {
    constructor(page) {
        this.page = page
    }
    async clickOnContinueShopping() {
        await this.page.locator(cartPageLocators.continueShoppingButton).click()
    }

    async getCartPageElements() {
        return {
            cartTitle: this.page.locator(cartPageLocators.cartTitle),
            shoppingCart: this.page.locator(cartPageLocators.continueShoppingButton),
            checkOut: this.page.locator(cartPageLocators.checkoutButton)
        }
    }

    async getCartProducts(){
         const names = await this.page.locator(cartPageLocators.productsName).allTextContents()
                const description = await this.page.locator(cartPageLocators.productsDescription).allTextContents()
                const prices = await this.page.locator(cartPageLocators.productsPrice).allTextContents()
        
                // Array of objects: [{ name, description, price }]
                const allCartProducts = names.map((name, index) => ({
                    name: name.trim(),
                    description: description[index].trim(),
                    price: prices[index].trim()
                }));
        
                return allCartProducts;
    }

    async removeFirstCartItem(){
        await this.page.locator(cartPageLocators.removeCartItemButton).first().click()
    }

    async checkout(){
        await this.page.locator(cartPageLocators.checkoutButton).click()
    }
}