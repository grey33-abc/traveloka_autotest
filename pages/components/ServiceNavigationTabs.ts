import { Page } from "@playwright/test";
import { BasePage } from "../base/BasePage";


export class ServiceNavigationTabs extends BasePage {
    readonly hotelsTab = this.page.getByTestId('product-pill-Hotels');
    readonly flightsTab = this.page.getByTestId('product-pill-Flights');
    readonly busShuttleTab = this.page.getByTestId('product-pill-Bus & Shuttle');
    readonly airportTransferTab = this.page.getByTestId('product-pill-Airport Transfer');
    readonly carRentalTab = this.page.getByTestId('product-pill-Car Rental');
    readonly thingsToDoTab = this.page.getByTestId('product-pill-Things to Do');
    readonly moreTab = this.page.getByTestId('product-pill-More');

    constructor(page: Page) {
        super(page);
    }

    async clickTab(tabName: string) {
        await this.page.getByTestId(`product-pill-${tabName}`).click();
    }

    async isTabActive(tabName: string): Promise<boolean> {
        const fill = await this.page
            .getByTestId(`product-pill-${tabName}`)
            .locator('path[fill="#235D9F"]')
            .count();
        return fill > 0;
    }

}
