import { page } from '@playwright/test'
import { orderCompleteLocators } from '../locators/order-complete-locators'

export class OrderCompletePage {
    constructor(page) {
        this.page = page;
    }

    async getPageElements() {
        return {
            pageInfo: this.page.locator(orderCompleteLocators.pageInfo),
            successMessage: this.page.locator(orderCompleteLocators.successMsg),
            backHomeButton: this.page.locator(orderCompleteLocators.backHomeButton)
        }
    }

    async getsuccessMsgText() {
        const text = this.page.locator(orderCompleteLocators.successMsg).textContent()
        return text;
    }

    async clickOnBackHomeButton() {
        await this.page.locator(orderCompleteLocators.backHomeButton).click()
    }
}