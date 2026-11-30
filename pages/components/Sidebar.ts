import { Locator } from "@playwright/test";
import BasePage from "../BasePage";

export default class Sidebar extends BasePage{
    private menuItem(itemName: string | RegExp): Locator{
        return this.page.getByRole('link', {name: itemName}).describe(`${itemName} menu button`)
    }

    async clickOnPIM(){
        await this.actions.click(this.menuItem('PIM'))
        await this.assertions.expectUrlToContain('pim/viewEmployeeList')
    }
}