import test, { Locator, Page } from "@playwright/test";

export default class Actions {
    constructor(private readonly page: Page) { }

    async navigateTo(url: string) {
        const stepDescription: string = `Navigating to URL: ${url}`
        await test.step(stepDescription, async () => {
            console.log(stepDescription)
            try {
                await this.page.goto(url)
            } catch (error) {
                console.error(`Failed to go to URL: ${url}`)
                throw error;
            }
        });
    }

    async type(elementLocator: Locator, text: string){
        const stepDescription: string = `Typing text: "${text}" into element: ${elementLocator.description()}`
        await test.step(stepDescription, async () => {
            console.log(stepDescription)
            try {
                await elementLocator.fill(text)
            } catch (error) {
                console.error(`Failed to enter text: \n${text} \nto element: ${elementLocator.description()}`)
                throw error;
            }
        });
    }

    async click(elementLocator: Locator){
        const stepDescription: string = `Clicking on element: ${elementLocator.description()}`
        await test.step(stepDescription, async () => {
            console.log(stepDescription)
            try {
                await elementLocator.click()
            } catch (error) {
                console.error(`Failed to click on element: ${elementLocator.description()}`)
                throw error;
            }
        });
    }
}