import { test } from '../fixtures/fixtures';
import Credentials from '../test-data/Credentials.json'


const username: string = Credentials.validData.username
let password: string = Credentials.validData.password
const PIMUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList'
test('AUTH-01 - Sign in and end the session', async ({ loginPage, dashboardPage, actions }) => {
  await loginPage.navigateToLoginPage();
  await loginPage.enterUsername(username)
  await loginPage.enterPassword(password)
  await loginPage.clickOnLoginBtn()
  await dashboardPage.isAt();
  await dashboardPage.sideBar.clickOnPIM();
  await dashboardPage.topbar.clickOnProfileDropdownBtn()
  await dashboardPage.topbar.clickOnLogoutBtn()
  await loginPage.isAt()
  await actions.navigateTo(PIMUrl)
  await loginPage.isAt()
});

test('AUTH-02 - Reject invalid credentials', async ({ loginPage, actions }) => {
  password = Credentials.invalidData.password
  await loginPage.navigateToLoginPage();
  await loginPage.enterUsername(username)
  await loginPage.enterPassword(password)
  await loginPage.clickOnLoginBtn()
  await loginPage.assertInvalidCredentialMsgIsVisible()
  await actions.navigateTo(PIMUrl)
  await loginPage.isAt()
});