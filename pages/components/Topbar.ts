import { Locator } from "@playwright/test";
import BasePage from "../BasePage";

export default class Topbar extends BasePage{
    private readonly profileDropdown: Locator = this.page.locator('.oxd-userdropdown-tab i').describe('Profile dropdown button')
    private readonly logoutBtn: Locator = this.page.getByRole('menuitem', {name: 'Logout'}).describe('Logout button')
    
    async clickOnProfileDropdownBtn(){
        await this.actions.click(this.profileDropdown)
    }
    async clickOnLogoutBtn(){
        await this.actions.click(this.logoutBtn)
    }
}