import { CommonPage } from "../pages/components/CommonPage";
import { SearchBar } from "../pages/components/SearchBar";
import { HomePageForHotelTab } from "../pages/home/HomePageForHotelTab";
import { RoomDetailPage } from "../pages/room/RoomDetailPage";
import { SearchResultPage } from "../pages/room/SearchResultPage";
import { test as base } from "@playwright/test";


type MyFixture = {
    homePageForHotelTab: HomePageForHotelTab;
    searchBar: SearchBar;
    roomDetailPage: RoomDetailPage;
    searchResultPage: SearchResultPage;
    commonPage: CommonPage;
}

export const test = base.extend<MyFixture>({
    homePageForHotelTab: async ({ page }, use) => {
        const homePageForHotelTab = new HomePageForHotelTab(page);
        await use(homePageForHotelTab);
    },
    searchBar: async ({ page }, use) => {
        const searchBar = new SearchBar(page);
        await use(searchBar);
    },
    roomDetailPage: async ({ page }, use) => {
        const roomDetailPage = new RoomDetailPage(page);
        await use(roomDetailPage);
    },
    searchResultPage: async ({ page }, use) => {
        const searchResultPage = new SearchResultPage(page);
        await use(searchResultPage);
    },
    commonPage: async ({ page }, use) => {
        const commonPage = new CommonPage(page);
        await use(commonPage);
    }
});

export { expect } from "@playwright/test";