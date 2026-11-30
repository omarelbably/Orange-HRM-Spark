import { Locator } from "@playwright/test";
import BasePage from "./BasePage";

export default class LoginPage extends BasePage {

    private readonly loginUrl: string = "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
    private readonly usernameInput: Locator = this.page.getByRole('textbox', {name: 'Username'}).describe('Username input field')
    private readonly passwordInput: Locator = this.page.getByRole('textbox', {name: 'Password'}).describe('Password input field')
    private readonly loginButton: Locator = this.page.getByRole('button', {name: 'Login'}).describe('Login button')
    
    private readonly invalidCredentialMsg: Locator = this.page.locator('[role="alert"] p').describe('Invalid credentials error')
    async isAt(){
       await this.assertions.expectUrlToContain('/login') 
    }
    async navigateToLoginPage(){
        await this.actions.navigateTo(this.loginUrl);
        await this.isAt();
        
    }
    async enterUsername(username: string){
        await this.actions.type(this.usernameInput, username)
    }
    async enterPassword(password: string){
        await this.actions.type(this.passwordInput, password)
    }
    async clickOnLoginBtn(){
        await this.actions.click(this.loginButton)
        await this.assertions.waitForPageToLoad()
    }

    async assertInvalidCredentialMsgIsVisible(){
        await this.assertions.expectToBeVisible(this.invalidCredentialMsg)
    }
}