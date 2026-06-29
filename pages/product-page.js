import { error } from "node:console";
import { productPageLocators } from "../locators/product-page-locators";


export class ProductPage {
    constructor(page) {
        this.page = page;
    }

    async logout() {
        await this.page.locator(productPageLocators.settingIcon).click()
        await this.page.waitForTimeout(2000)
        await this.page.locator(productPageLocators.logout).click()
    }

    async openAboutPage() {
        await this.page.locator(productPageLocators.settingIcon).click()
        await this.page.locator(productPageLocators.aboutLink).click()
    }

    async validateAllProductsDisplayed() {
        const names = await this.page.locator(productPageLocators.productsName).allTextContents();
        const descriptions = await this.page.locator(productPageLocators.productsDescription).allTextContents();
        const prices = await this.page.locator(productPageLocators.productsPrice).allTextContents();
        const buttonsCount = await this.page.locator(productPageLocators.productsButton).count();

        if (names.length === 0) {
            throw new Error("No products found")
        }

        if (names.length !== descriptions.length || names.length !== prices.length || names.length !== buttonsCount) {
            throw new Error("Mistach between the product details")
        }
    }

    async addFirstProductToCart() {
        await this.page.locator(productPageLocators.productsButton).first().click()
    }

    async addAllProductsToCart() {
        const buttons = await this.page.locator(productPageLocators.productsButton).all();

        for (const button of buttons) {
            await button.click();
        }
    }

    async addSpecificProductToCart(productNames) {
        await this.page.locator(productPageLocators.inventoryList).waitFor({ state: 'visible' })
        const addProducts = this.page.locator(productPageLocators.productsName)

        const count = await addProducts.count()

        for (let i = 0; i < count; i++) {
            const name = await addProducts.nth(i).textContent()

            if (name && productNames.includes(name.trim())) {
                await this.page.locator(productPageLocators.productsButton).nth(i).click()
            }
        }
    }

    async filterByNameAtoZ() {
        await this.page.selectOption(productPageLocators.filterDropdown, "az")
    }

    async filterByNameZtoA() {
        await this.page.selectOption(productPageLocators.filterDropdown, "za")
    }

    async filterByPriceHighToLow() {
        await this.page.selectOption(productPageLocators.filterDropdown, "hilo")
    }

    async filterByPriceLowToHigh() {
        await this.page.selectOption(productPageLocators.filterDropdown, "lohi")
    }

    async getProductNames() {
        return await this.page.locator(productPageLocators.productsName).allTextContents()
    }


    async getProductPrices() {
        const prices = await this.page.locator(productPageLocators.productsPrice).allTextContents()
        return prices.map(price => parseFloat(price.replace("$", '')))
    }

    async clickOnCartLink() {
        await this.page.locator(productPageLocators.cartLink).click()
    }

    async getFirstProductDetails() {
        const name = await this.page.locator(productPageLocators.productsName).first().textContent()
        const description = await this.page.locator(productPageLocators.productsDescription).first().textContent()
        const price = await this.page.locator(productPageLocators.productsPrice).first().textContent()

        return {
            name: name?.trim(),
            description: description?.trim(),
            price: price?.trim()
        }
    }

    async getAllProductDetails() {
        const names = await this.page.locator(productPageLocators.productsName).allTextContents()
        const description = await this.page.locator(productPageLocators.productsDescription).allTextContents()
        const prices = await this.page.locator(productPageLocators.productsPrice).allTextContents()

        // Array of objects: [{ name, description, price }]
        const allProducts = names.map((name, index) => ({
            name: name.trim(),
            description: description[index].trim(),
            price: prices[index].trim()
        }));

        return allProducts;
    }

    async getSpecificProdctDetails(productNames) {
        const names = await this.page.locator(productPageLocators.productsName).allTextContents()
        const description = await this.page.locator(productPageLocators.productsDescription).allTextContents()
        const prices = await this.page.locator(productPageLocators.productsPrice).allTextContents()

        // Array of objects: [{ name, description, price }]
        const allProducts = names.map((name, index) => ({
            name: name.trim(),
            description: description[index].trim(),
            price: prices[index].trim()
        }));

        return allProducts.filter(p => productNames.includes(p.name));
    }

}