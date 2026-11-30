import {test as baseTest} from '@playwright/test'
import LoginPage from '../pages/LoginPage';
import DashboardPage from '../pages/DashboardPage';
import Actions from '../utility/Actions';

type pages = {
    loginPage: LoginPage,
    dashboardPage :DashboardPage,
    actions: Actions
}

const testPages = baseTest.extend<pages>({
    loginPage: async({page}, use) =>{
        await use(new LoginPage(page))
    },
    dashboardPage: async({page}, use) =>{
        await use(new DashboardPage(page))
    },
    actions: async({page}, use) =>{
        await use(new Actions(page))
    }
})
export const test = testPages;