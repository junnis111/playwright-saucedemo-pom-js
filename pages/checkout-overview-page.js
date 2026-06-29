import {page} from '@playwright/test'
import { checkoutOverviewLocators } from '../locators/checkout-overview-locators'

export class CheckoutOverviewPage{
   constructor(page) {
        this.page = page
    }

    async getCheckoutOverviewElements(){
        return{
            pageInfo: this.page.locator(checkoutOverviewLocators.pageInfo),
            cancelButton: this.page.locator(checkoutOverviewLocators.cancelButton),
            finishButton: this.page.locator(checkoutOverviewLocators.finishButton),
        }
    }

    async getOverviewProducts(){
        const names = await this.page.locator(checkoutOverviewLocators.productsName).allTextContents()
        const descriptions = await this.page.locator(checkoutOverviewLocators.productsDescription).allTextContents()
        const prices = await this.page.locator(checkoutOverviewLocators.productsPrice).allTextContents()

        const allProducts = names.map((name , index) =>({
            name: name.trim(),
            description: descriptions[index].trim(),
            price: prices[index].trim()

        }))

        return allProducts;
    }

    async getItemTotal(){
        const itemTotalValue = await this.page.locator(checkoutOverviewLocators.itemTotal).textContent()
        return parseFloat(itemTotalValue?.replace("Item total: $" , "").trim())
    }

     async getTax(){
        const itemTotalValue = await this.page.locator(checkoutOverviewLocators.tax).textContent()
        return parseFloat(itemTotalValue?.replace("Tax: $" , "").trim())
    }


     async getTotal(){
        const itemTotalValue = await this.page.locator(checkoutOverviewLocators.total).textContent()
        return parseFloat(itemTotalValue?.replace("Total: $" , "").trim())
    }

    async clickCancel(){
        await this.page.locator(checkoutOverviewLocators.cancelButton).click()
    }

    async clickFinish(){
        await this.page.locator(checkoutOverviewLocators.finishButton).click()
    }

}