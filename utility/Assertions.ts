import test, { expect, Locator, Page } from "@playwright/test";

export default class Assertions {
    constructor(private readonly page: Page) { }

    async waitForPageToLoad() {
        const stepDescription: string = `Waiting for page to load`
        await test.step(stepDescription, async () => {
            console.log(stepDescription)
            try {
                await this.page.waitForLoadState('load')
                await this.page.waitForLoadState('networkidle')

            } catch (error) {
                console.error(`Failed to wait for page to load`)
                throw error;
            }
        });
    }

    async expectUrlToContain(text: string){
        await this.waitForPageToLoad()
        const stepDescription: string = `Expect URL: ${this.page.url()} \nTo contain: ${text}`
        await test.step(stepDescription, async () => {
            console.log(stepDescription)
            try {
                await expect(this.page).toHaveURL(new RegExp(text))

            } catch (error) {
                console.error(`Failed to wait for page to load`)
                throw error;
            }
        });
    }

    async expectToBeTrue(elementLocator: Locator){
        const stepDescription: string = `Expect element to be visible: ${elementLocator.description()}`
        await test.step(stepDescription, async () => {
            console.log(stepDescription)
            try {
                expect.poll(async () => (await elementLocator.isVisible()), {timeout: 2000}).toBe(true)

            } catch (error) {
                console.error(`Failed to wait for page to load`)
                throw error;
            }
        });
    }
}