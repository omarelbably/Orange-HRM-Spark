import BasePage from "./BasePage";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

export default class DashboardPage extends BasePage{
    public readonly sideBar: Sidebar = new Sidebar(this.page)
    public readonly topbar: Topbar = new Topbar(this.page)
    async isAt(){
        await this.assertions.expectUrlToContain('/dashboard') 
    }
}