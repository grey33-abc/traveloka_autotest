import { expect, Page } from "@playwright/test";
import { BasePage } from "../base/BasePage";
import { HomePageForHotelTab } from "../home/HomePageForHotelTab";
import { SearchBar } from "../components/SearchBar";


export class RoomDetailPage extends HomePageForHotelTab {
    readonly lnkOverview = this.page.getByTestId('link-OVERVIEW');
    readonly lnkRooms = this.page.getByTestId('link-ROOMS');
    readonly lnkAreaInfo = this.page.getByTestId('link-AREA_INFO');
    readonly lnkFacilities = this.page.getByTestId('link-FACILITIES');
    readonly lnkPolicy = this.page.getByTestId('link-POLICY');
    readonly lnkReviews = this.page.getByTestId('link-REVIEW');

    readonly btnCopyHotel = this.page.getByTestId('copy-hotel-btn');
    readonly backToTopBtn = this.page.getByTestId('to_top_button');
    readonly saveAccommodationBtn = this.page.getByText('Save Accommodation');

    readonly hotelName = this.page.getByTestId('display_name_label');
    readonly btnSelectRoom = this.page.getByTestId('overview_select_room_button');

    readonly overViewSection = this.page.getByTestId('hotel-summary-v2').locator('>div');
    readonly roomSection = this.page.getByTestId('section-room-search');
    readonly locationSection = this.page.getByTestId('section-location');
    readonly facilitiesSection = this.page.getByTestId('section-facility');
    readonly policySection = this.page.getByTestId('section-policy');
    readonly reviewSection = this.page.getByTestId('section-review-summary');

    readonly reviewRatingBtn = this.page.getByTestId('review-rating');
    readonly sidePanelReview = this.page.getByTestId('side-panel-v2');
    readonly summaryLocationBtn = this.page.getByTestId('summary-location-see-map');
    readonly mapPopup = this.page.getByTestId('hotel-location-modal');
    readonly mapPopupCloseBtn = this.mapPopup.getByTestId('hotel-location-modal-close-button');
    readonly readMoreFacilitiesBtn = this.page.locator("//div[@data-testid='summary-facility']/descendant::div[@role='button']");
    readonly summaryDescription = this.page.getByTestId('summary-description-fullwidth').getByText('Read More');
    readonly summaryReviewList = this.page.getByTestId('summary-review-list');
    readonly reviewPopupClose = this.page.locator("//h2[text()='Review from Guest']/following-sibling::div");
    readonly reviewPopup = this.page.locator("//h2[text()='Review from Guest']");
    readonly closeSummaryBtn = this.page.locator("//h2[contains(text(),'About')]/following-sibling::div");
    readonly photoGallerySection = this.page.getByTestId('section-photo-gallery');
    readonly galleryPopup = this.page.getByTestId('accom_photo_lightbox');
    readonly closeGalleryPopupBtn = this.page.getByTestId('photo_tab_close_button');


    readonly roomPreferenceBtn = this.page.locator("//div[contains(@data-testid,'filter-button-')]");
    readonly priceDisplaySelector = this.page.getByTestId('price-display-config-selector');
    readonly priceDisplayDropdown = this.page.getByTestId('price-display-config-dropdown');
    readonly firstRoomCard = this.page.getByTestId('room_inventory_group_card').first();
    readonly firstRoomCardInfo = this.firstRoomCard.getByTestId('room_group_static_info').first();
    readonly firstRoomCardCarousel = this.firstRoomCard.getByTestId('grid-view-card-carousel');
    readonly firstRoomCardNextBtn = this.firstRoomCard.getByTestId('carousel-right-chevron');
    readonly firstRoomCardPrevBtn = this.firstRoomCard.getByTestId('carousel-left-chevron');
    readonly firstRoomOptionBreakfast = this.firstRoomCard.getByTestId('room_inventory_breakfast').first();
    readonly firstRoomOptionDetail = this.firstRoomCard.getByTestId('room_inventory_detail').first();
    readonly firstRoomOptionOccupancy = this.firstRoomCard.getByTestId('room_inventory_occupancy').first();
    readonly firstRoomOptionPrice = this.firstRoomCard.getByTestId('room_inventory_price_summary').first();
    readonly firstRoomOptionChooseBtn = this.firstRoomCard.getByRole('button', { name: 'Choose' }).first();

    readonly seeRoomDetailBtn = this.firstRoomCard.getByText('See Room Details');
    readonly roomDetailPopup = this.page.getByTestId('accom_photo_lightbox');
    readonly seeRoomOptionsBtn = this.page.getByRole('button', { name: 'See Room Options' });
    readonly navigateLeftInPopup = this.roomDetailPopup.locator('[data-id="IcSystemChevronRight"]');
    readonly navigateRightInPopup = this.roomDetailPopup.locator('[data-id="IcSystemChevronLeft"]');


    readonly accomAddress = this.locationSection.locator('>div').first();
    readonly locationMapPreview = this.page.getByTestId('location-static-map');
    readonly locationLandmarks = this.page.getByTestId('location-landmarks');
    readonly locationSeeMapBtn = this.page.getByTestId('location-see-map-button');
    readonly locationReadMoreBtn = this.page.getByTestId('section-about').getByRole('button', { name: 'Read More' });
    readonly locationReadLessBtn = this.page.getByTestId('section-about').getByRole('button', { name: 'Read Less' });
    readonly locationDescription = this.page.getByTestId('about-content');


    readonly firstPhotoFacility = this.facilitiesSection.locator('div').first().locator('div').first();
    readonly navigateRightGalleryPopup = this.galleryPopup.locator('div').first().locator('div[tabindex="0"]').last();
    readonly navigateLeftGalleryPopup = this.galleryPopup.locator('div').first().locator('div[tabindex="0"]').first();
    readonly galleryCategories = this.galleryPopup.locator('div').first().locator("xpath=/following-sibling::div").first();

    readonly faqPreview = this.page.getByTestId('section-faq');
    readonly firstFaqitem = this.faqPreview.locator("xpath=/div[2]/div").first();
    readonly closeFirstFaq = this.page.locator('.css-1dbjc4n.r-1777fci.r-19u6a5r > svg').first();
    readonly seeAllFaq = this.page.getByRole('button', { name: 'See All' });
    readonly faqPanel = this.page.locator('.css-1dbjc4n.r-18u37iz.r-f4gmv6.r-1wtj0ep.r-ymttw5.r-1yzf0co');
    readonly closePanelBtn = this.page.locator('.css-1dbjc4n.r-1loqt21 > svg').first();


    readonly reviewList = this.reviewSection.getByTestId('review-list-container');
    readonly sortByDropdown = this.reviewSection.getByText('Sort by');
    readonly reviewItems = this.reviewList.locator('article');
    readonly formatDropdown = this.reviewSection.getByText('Format').first();
    readonly preferenceDropdown = this.reviewSection.getByText('Preferences').first();
    readonly btnResetInPref = this.reviewSection.getByRole('button', { name: 'Reset' }).first();
    readonly btnApplyPref = this.reviewSection.getByRole('button', { name: 'Apply' });
    readonly numberOfReviews = this.reviewSection.locator("//h3[contains(text(),'review(s)')]");
    readonly nextPageBtn = this.reviewSection.getByTestId('next-page-btn').first();
    readonly prevPageBtn = this.reviewSection.getByTestId('prev-page-btn').first();



    constructor(page: Page) {
        super(page);

    }

    async waitForRoomDetailPageLoaded() {
        await this.page.waitForURL(/detail/);
    }

    async clickTab(tabName: 'Overview' | 'Rooms' | 'Location' | 'Facilities' | 'Policy' | 'Reviews') {
        const tabMap = {
            'Overview': this.lnkOverview,
            'Rooms': this.lnkRooms,
            'Location': this.lnkAreaInfo,
            'Facilities': this.lnkFacilities,
            'Policy': this.lnkPolicy,
            'Reviews': this.lnkReviews
        }

        const targetTab = tabMap[tabName];
        if (targetTab) {
            await targetTab.click();
        }
    }

    async scrollDown() {
        await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    }

    async clickCopyLink() {
        await this.btnCopyHotel.click();
    }

    async clickBackToTop() {
        await this.backToTopBtn.click();
    }

    async clickSaveAccommodation() {
        await this.saveAccommodationBtn.click();
    }


    // Overview
    async clickRandomGuestComment(): Promise<boolean> {
        const comments = this.summaryReviewList.locator('[data-testid^="summary-review-item-"]');
        const count = await comments.count();

        if (count > 0) {
            // 0 <= x < 1
            const randomIndex = Math.floor(Math.random() * count);
            await comments.nth(randomIndex).click();
            return true;
        }
        console.log('No guest comments available to click.');
        return false;
    }

    async clickCloseReviewPopup() {
        await this.reviewPopupClose.click();
    }

    async isReviewPopupVisible(): Promise<boolean> {
        return await this.reviewPopup.isVisible();
    }

    async clickSeeMapbtn() {
        await this.summaryLocationBtn.click();
    }

    async isFullMapIsVisible(): Promise<boolean> {
        return await this.mapPopup.isVisible();
    }

    async clickCloseFullMap() {
        await this.mapPopupCloseBtn.click();
    }

    async clickReadMoreFacilities() {
        await this.readMoreFacilitiesBtn.click();
    }

    async clickReadMoreIfVisible() {
        const isVisible = await this.summaryDescription
            .waitFor({ state: 'visible', timeout: 3000 })
            .then(() => true)
            .catch(() => false);

        if (isVisible) {
            await this.summaryDescription.click();
        }
    }

    async getNameHotel(): Promise<string> {
        return await this.hotelName.textContent() || '';
    }

    async getAboutTitleByHotelName() {
        const hotelName = await this.getNameHotel();

        return this.page.getByRole('heading', {
            name: `About ${hotelName}`,
            exact: true
        }).last();
    }

    async clickCloseSummaryPopup() {
        await this.closeSummaryBtn.click();
    }

    async clickSelectRoom() {
        await this.btnSelectRoom.click();
    }

    async clickRandomGalleryImage() {
        const images = this.photoGallerySection.locator('img[src]');
        const count = await images.count();

        if (count === 0) {
            return false;
        }

        const randomIndex = Math.floor(Math.random() * count);
        const image = images.nth(randomIndex);

        await image.scrollIntoViewIfNeeded();
        await image.click();

        return true;
    }

    // Room
    async isPreferenceFilterDisplayed(): Promise<boolean> {
        return await this.roomPreferenceBtn.first().isVisible();
    }

    async getPreferenceFilterCount(): Promise<number> {
        return await this.roomPreferenceBtn.count();
    }

    async selectPreferenceFilter(index: number) {
        await this.roomPreferenceBtn.nth(index).click();
    }

    async isPreferenceFilterActive(index: number): Promise<boolean> {
        const chip = this.roomPreferenceBtn.nth(index);
        const ariaChecked = await chip.getAttribute('aria-checked');
        return ariaChecked === 'true';
    }

    async getActivePreferenceFilterCount(): Promise<number> {
        const chips = this.roomPreferenceBtn;
        const count = await chips.count();
        let activeCount = 0;
        for (let i = 0; i < count; i++) {
            const ariaChecked = await chips.nth(i).getAttribute('aria-checked');
            if (ariaChecked === 'true') activeCount++;
        }
        return activeCount;
    }

    async getRoomCardCount(): Promise<number> {
        const roomCards = this.roomSection.locator('[data-testid^="room-inventory-group-card"]');
        return await roomCards.count();
    }

    async isPriceDisplayDropdownVisible(): Promise<boolean> {
        await this.priceDisplaySelector.click();
        return await this.priceDisplayDropdown.isVisible();
    }

    async setPriceDisplay(option: string) {
        await this.priceDisplaySelector.click();
        await this.page.getByText(option).first().click({ force: true });
        await expect(this.priceDisplaySelector).toHaveValue(option, { timeout: 10000 });
    }

    async getSelectedPriceDisplay(): Promise<string> {
        return await this.priceDisplaySelector.inputValue();
    }

    async getFirstNPrices(n: number): Promise<number[]> {
        const priceElements = this.page.getByTestId('room_inventory_cheapest_rate');
        const count = Math.min(await priceElements.count(), n);
        const prices: number[] = [];

        for (let i = 0; i < count; i++) {
            const text = await priceElements.nth(i).textContent() || '';
            prices.push(parseInt(text.replace(/\./g, '').replace(/[^0-9]/g, '')));
        }
        return prices;
    }



    async clickNextRoomImage() {
        await this.firstRoomCardCarousel.hover();
        const nextBtn = this.firstRoomCard.getByTestId('carousel-right-chevron');
        await nextBtn.click({ force: true });
        // await this.page.waitForTimeout(500);
        await this.firstRoomCardCarousel.locator('img').first().waitFor({ state: 'visible' });
    }

    async clickPrevRoomImage() {
        await this.firstRoomCardCarousel.hover();
        const prevBtn = this.firstRoomCard.getByTestId('carousel-left-chevron');
        await prevBtn.click({ force: true });
        // await this.page.waitForTimeout(500);
        await this.firstRoomCardCarousel.locator('img').first().waitFor({ state: 'visible' });
    }

    async clickSeeRoomDetails() {
        await this.seeRoomDetailBtn.click();
    }

    async isRoomDetailPopupVisible(): Promise<boolean> {
        return await this.roomDetailPopup.isVisible();
    }

    async clickSeeRoomOptions() {
        await this.seeRoomOptionsBtn.click();
    }

    async getPopupCurrentImageAlt(): Promise<string> {
        return await this.roomDetailPopup.locator('img').first().getAttribute('alt') || '';
    }

    async clickNextInPopup() {
        await this.navigateRightInPopup.click({ force: true });
        // await this.page.waitForTimeout(500);
        await this.firstRoomCardCarousel.locator('img').first().waitFor({ state: 'visible' });
    }

    async clickPrevInPopup() {
        await this.navigateLeftInPopup.click({ force: true });
        // await this.page.waitForTimeout(500);
        await this.firstRoomCardCarousel.locator('img').first().waitFor({ state: 'visible' });
    }

    // location

    async clickDiscoverMorePlaces() {
        await this.locationSeeMapBtn.click();
    }

    async isLocationDescriptionExpanded(): Promise<boolean> {
        const btn = this.page.getByTestId('section-about').locator('[aria-live="polite"][role="button"]');
        const dataId = await btn.locator('div[aria-hidden="true"] svg').getAttribute('data-id');
        return dataId === 'IcSystemChevronUp';
    }

    async clickReadMoreLocation() {
        await this.locationDescription.scrollIntoViewIfNeeded();
        await this.locationReadMoreBtn.click();
    }

    // facilities
    async getGalleryCategoryCount(): Promise<number> {
        return await this.galleryCategories.locator('div').count();
    }

    async switchGalleryCategory(index: number) {
        await this.galleryCategories.locator('div').nth(index).click();
    }


    async getGalleryCategoryText(index: number): Promise<string> {
        return await this.galleryCategories.locator('div').nth(index).textContent() || '';
    }

    async getCategoryTextInThumbnail(): Promise<string> {
        return await this.firstPhotoFacility.locator('div').first().textContent() || '';
    }

    // Policy
    async isFaqItemExpanded(): Promise<boolean> {
        const style = await this.page
            .locator('.css-1dbjc4n.r-1777fci.r-19u6a5r')
            .first()
            .getAttribute('style') || '';
        console.log(style);
        return style.includes('rotate(-180deg)');
    }

    // Review
    async sortBy(option: string) {
        await this.sortByDropdown.click();
        await this.page.getByTestId('header-dropdown-menu')
            .locator('xpath=following-sibling::div')
            // .locator('xpath=descendant::div')
            .getByText(option, { exact: true })
            .first()
            .click({ force: true });
        // await expect(this.sortByDropdown).toContainText(option, { timeout: 10000 });
    }

    async sortByFormat(option: string) {
        await this.formatDropdown.click();
        await this.page.getByTestId('header-dropdown-menu')
            .locator('xpath=following-sibling::div')
            .getByText(option, { exact: true })
            .first()
            .click({ force: true });

    }

    async selectPreferencesFilterChip(option: string) {
        await this.page.getByText('PreferencesReset')
            .locator("xpath=parent::div")
            .getByText(option, { exact: true })
            .click();
    }

    async getSelectedSortOption(): Promise<string> {
        return await this.sortByDropdown.locator("xpath=following-sibling::div").textContent() || '';
    }

    async getSelectedSortByFormat(): Promise<string> {
        return await this.formatDropdown.locator("xpath=following-sibling::div").textContent() || '';
    }

    async getNumberReviews(): Promise<string> {
        return await this.numberOfReviews.textContent() || '';
    }

    async getFirstNReviewRatings(n: number): Promise<number[]> {
        const ratingElements = this.reviewList.getByTestId('tvat-ratingScore');
        const count = Math.min(await ratingElements.count(), n);
        const ratings: number[] = [];
        for (let i = 0; i < count; i++) {
            const text = await ratingElements.nth(i).textContent() || '';
            ratings.push(parseFloat(text.replace(/[^0-9.]/g, '')));
        }
        return ratings;
    }

    /**
     *  Reviewed	phải có chữ Reviewed
        \s+	1 hoặc nhiều khoảng trắng
        (\d+)	lấy số
        (week|month|year)	lấy đơn vị
        i	không phân biệt hoa thường
     */
    private parseReviewTimeToWeeks(text: string): number {
        const match = text.match(/Reviewed\s+(\d+)\s+(week|month|year)/i);
        if (!match) return 0;

        const value = parseInt(match[1]);
        const unit = match[2].toLowerCase();

        switch (unit) {
            case 'week': return value;
            case 'month': return value * 4;
            case 'year': return value * 52;
            default: return 0;
        }
    }

    async getFirstNReviewTimes(n: number): Promise<number[]> {
        const timeElements = this.reviewSection
            .locator("//div[contains(text(),'Reviewed')]");
        const count = Math.min(await timeElements.count(), n);
        const times: number[] = [];

        for (let i = 0; i < count; i++) {
            const text = await timeElements.nth(i).textContent() || '';
            times.push(this.parseReviewTimeToWeeks(text));
        }
        return times;
    }

    private parseHelpfulCount(text: string): number {
        const match = text.match(/(\d+)\s+people find it helpful/i);
        return match ? parseInt(match[1]) : 0;
        // "Find this review helpful?" → trả về 0
        // "5 people find it helpful" → trả về 5
    }

    async getFirstNHelpfulCounts(n: number): Promise<number[]> {
        const count = Math.min(await this.reviewItems.count(), n);
        const counts: number[] = [];

        for (let i = 0; i < count; i++) {
            const helpfulDiv = this.reviewItems.nth(i)
                .locator("//div[contains(text(),'helpful')]").last();
            const text = await helpfulDiv.textContent() || '';
            counts.push(this.parseHelpfulCount(text));
        }
        return counts;
    }

    async getFirstReviewItem(): Promise<string> {
        return await this.reviewItems.first().textContent() || '';
    }

    async getFirstNCategory(n: number): Promise<string[]> {
        const count = Math.min(await this.reviewItems.count(), n);
        const category: string[] = [];

        for (let i = 0; i < count; i++) {
            const categoryDiv = this.reviewItems.nth(i)
                .locator('img').locator("xpath=following-sibling::div").first();
            const text = await categoryDiv.textContent() || '';
            category.push(text);
        }
        return category;
    }







}