import { Page } from "@playwright/test";
import Actions from "../utility/Actions";
import Assertions from "../utility/Assertions";


export default class BasePage {
    protected readonly actions: Actions;
    protected readonly assertions: Assertions;

    constructor(protected readonly page: Page) {
        this.actions = new Actions(page)
        this.assertions = new Assertions(page)
    }
}