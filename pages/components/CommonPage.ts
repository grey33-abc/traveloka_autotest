import { Page } from "@playwright/test";
import { BasePage } from "../base/BasePage";
import { ServiceNavigationTabs } from "./ServiceNavigationTabs";


export class CommonPage extends BasePage {
    readonly serviceNavigationTabs: ServiceNavigationTabs;

    constructor(page: Page){
        super(page);
        this.serviceNavigationTabs = new ServiceNavigationTabs(page);
    }
}