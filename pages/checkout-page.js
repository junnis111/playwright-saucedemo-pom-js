import { page } from '@playwright/test'
import { checkoutPageLocators } from '../locators/checkout-page-locators'
import { cartPageLocators } from '../locators/cart-page-locators'

export class CheckoutPage{
    constructor(page){
        this.page = page
    }

    async getCheckoutElements(){
        return{
            pageInfo: this.page.locator(checkoutPageLocators.pageInfo),
            cancelButton: this.page.locator(checkoutPageLocators.cancelButton),
            continueButton: this.page.locator(checkoutPageLocators.continueButton),
        }
}

    async fillCheckoutDetails(firstName, lastName, postalCode){
        await this.page.locator(checkoutPageLocators.firstName).fill(firstName)
        await this.page.locator(checkoutPageLocators.lastName).fill(lastName)
        await this.page.locator(checkoutPageLocators.postalCode).fill(postalCode)
    }

    async clickCancel(){
        await this.page.locator(checkoutPageLocators.cancelButton).click()
    }

    async clickonContinue(){
        await this.page.locator(checkoutPageLocators.continueButton).click()
    }

    async getErrorMessage(){
        return await this.page.locator(checkoutPageLocators.errorMsg).textContent()
    }
}
