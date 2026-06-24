import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "../base/BasePage";


export class SearchBar extends BasePage {
    readonly destinationField = this.page.getByTestId('autocomplete-field');
    readonly dateField = this.page.getByTestId('check-in-date-field');
    readonly occupancyField = this.page.getByTestId('occupancy-field');
    readonly searchButton = this.page.getByTestId('search-submit-button');
    readonly adultPaxMinusButton = this.page.getByTestId('occupancy-adult-pax-row-minus-button');
    readonly childrenPaxMinusButton = this.page.getByTestId('occupancy-children-pax-row-minus-button')
    readonly roomPaxMinusButton = this.page.getByTestId('occupancy-room-pax-row-minus-button');
    readonly adultPaxPlusButton = this.page.getByTestId('occupancy-adult-pax-row-plus-button')
    readonly childrenPaxPlusButton = this.page.getByTestId('occupancy-children-pax-row-plus-button');
    readonly roomPaxPlusButton = this.page.getByTestId('occupancy-room-pax-row-plus-button')
    readonly occupancyDoneButton = this.page.getByTestId('occupancy-done-btn');
    readonly accommmodationTypeAll = this.page.getByRole('heading', { name: 'All' });
    readonly accommmodationTypeHotel = this.page.getByTestId('accom-type-picker').getByRole('heading', { name: 'Hotels' });
    readonly accommmodationTypeVilla = this.page.getByRole('heading', { name: 'Villa' });
    readonly accommmodationTypeApartment = this.page.getByRole('heading', { name: 'Apartment' });

    readonly citySuggestionList = this.page.getByTestId('accom_autocomplete_v2_content');
    readonly citySuggestion = this.page.getByTestId('accom_autocomplete_item_0');
    readonly searchHistory = this.page.getByTestId('accom_search_history');
    readonly clearHistoryBtn = this.page.getByTestId('clear_history_btn');
    readonly emptybanner = this.page.getByTestId('autocomplete-empty-banner');
    readonly requireField = this.page.getByText('This is required');

    readonly calendarPopup = this.page.getByTestId('touchable-stay-date-picker').locator('xpath=/following-sibling::div');
    readonly calendarMonth = this.page.getByTestId('calendar-month').first();

    readonly occupancyPopup = this.page.locator("//input[@data-testid='occupancy-field']/ancestor::div[@data-testid='touchable-undefined']/following-sibling::div");
    readonly occupancyAdult = this.adultPaxMinusButton.locator('xpath=following-sibling::div[1]');
    readonly occupancyChildren = this.childrenPaxMinusButton.locator('xpath=following-sibling::div[1]');
    readonly occupancyRoom = this.roomPaxMinusButton.locator('xpath=following-sibling::div[1]');
    readonly occupancyChildAge = this.page.getByTestId('occupancy-child-age-field');
    readonly roomExceedsAdultWarning = this.page.getByText('Number of room(s) can’t be');

    readonly destinationFieldInResultPage = this.page.getByTestId('white-autocomplete-field');
    readonly dateFieldInResultPage = this.page.getByTestId('white-check-in-date-field');
    readonly occupancyInResultPage = this.page.getByTestId('white-occupancy-field');

    constructor(page: Page) {
        super(page);
    }

    async openLocation() {
        await this.destinationField.click();
    }

    async openDatePicker() {
        await this.dateField.click();
    }

    async openOccupancy() {
        await this.occupancyField.click();
    }

    async clickSearch() {
        await this.searchButton.click();
    }

    async selectDate(day: number, month: number, year: number) {
        await this.page
            .getByTestId(`date-cell-${day}-${month}-${year}`)
            .click();
    }

    async isDateSelectInCalendar(day: number, month: number, year: number): Promise<boolean> {
        const cell = this.page.getByTestId(`date-cell-${day}-${month}-${year}`);

        // đợi animation settle
        await cell.waitFor({ state: 'visible' });
        // await this.page.waitForTimeout(3000);
        await this.page.waitForLoadState('networkidle');

        const styleDate = await cell.getAttribute('style') || '';
        return styleDate.includes('0.25s');
    }



    async selectDateRange(checkIn: { day: number, month: number, year: number }, checkOut: { day: number, month: number, year: number }) {
        await this.openDatePicker();
        await this.selectDate(checkIn.day, checkIn.month, checkIn.year);
        await this.selectDate(checkOut.day, checkOut.month, checkOut.year);

    }

    async getCount(locator: Locator): Promise<number> {
        const text = await locator.textContent();
        return parseInt(text || '0');
    }


    async setCount(plusBtn: Locator, minusBtn: Locator, rowTestId: Locator, target: number) {

        let current = await this.getCount(rowTestId);
        while (current > target) {
            await minusBtn.click();
            current--;
        }

        while (current < target) {
            await plusBtn.click();
            current++;
        }
    }

    async setChildrenAges(ages: number[]) {
        for (let i = 0; i < ages.length; i++) {
            await this.page
                .getByTestId('occupancy-child-age-field')
                .nth(i)
                .selectOption(String(ages[i]));
        }

    }

    async setOccupancy(adults: number, children: number, rooms: number, childrenAges?: number[]) {
        await this.openOccupancy();
        await this.setCount(this.adultPaxPlusButton, this.adultPaxMinusButton, this.occupancyAdult, adults);
        await this.setCount(this.childrenPaxPlusButton, this.childrenPaxMinusButton, this.occupancyChildren, children);
        await this.setCount(this.roomPaxPlusButton, this.roomPaxMinusButton, this.occupancyRoom, rooms);

        if (children && childrenAges) {
            await this.setChildrenAges(childrenAges);
        }

        await this.occupancyDoneButton.click();
    }

    async search(destination: string, checkIn: { day: number, month: number, year: number }, checkOut: { day: number, month: number, year: number }, adults: number, children: number, rooms: number, childrenAges?: number[]) {
        await this.openLocation();
        await this.page.keyboard.type(destination);
        // await this.page.waitForTimeout(7000); // chờ dropdown hiện
        await this.page.getByText(destination).first().click();

        await this.selectDateRange(checkIn, checkOut);
        // await this.page.waitForTimeout(7000);

        await this.setOccupancy(adults, children, rooms, childrenAges);
        // await this.page.waitForTimeout(7000);

        await this.clickSearch();
        // await this.page.waitForLoadState('networkidle');
    }

    async getSelectedDate(): Promise<string> {
        return await this.dateField.inputValue() || '';
    }

    async getSelectedDateInResultPage(): Promise<string> {
        return await this.dateFieldInResultPage.inputValue() || '';
    }

    async isDateRangeSelected(
        checkIn: { day: number, month: number, year: number },
        checkOut: { day: number, month: number, year: number }
    ): Promise<boolean> {
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
            'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const checkInStr = `${checkIn.day} ${monthNames[checkIn.month - 1]} ${checkIn.year}`;
        const checkOutStr = `${checkOut.day} ${monthNames[checkOut.month - 1]} ${checkOut.year}`;
        const value = await this.getSelectedDate();
        return value.includes(checkInStr) && value.includes(checkOutStr);
    }

    async isDateRangeSelectedInResultPage(
        checkIn: { day: number, month: number, year: number },
        checkOut: { day: number, month: number, year: number }
    ): Promise<boolean> {
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
            'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const checkInStr = `${checkIn.day} ${monthNames[checkIn.month - 1]} ${checkIn.year}`;
        const checkOutStr = `${checkOut.day} ${monthNames[checkOut.month - 1]} ${checkOut.year}`;
        const value = await this.getSelectedDateInResultPage();
        return value.includes(checkInStr) && value.includes(checkOutStr);
    }

    async getOccupancyValue(): Promise<string> {
        return this.occupancyField.inputValue() || '';
    }

    async getOccupancyValueInResultPage(): Promise<string> {
        return this.occupancyInResultPage.inputValue() || '';
    }

    async selectChildAge(childIndex: number, age: number) {
        // childIndex là 1-based (child 1, child 2...) nên -1 để thành 0-based
        await this.page
            .getByTestId('occupancy-child-age-field')
            .nth(childIndex - 1)
            .click();

        // click option trong dropdown
        await this.page
            .locator('[data-testid="dropdown-menu-item"]')
            .filter({ hasText: String(age) })
            .click();
    }


    async tryIncreaseRoomBeyondAdult(): Promise<{ warningVisible: boolean; roomCount: number }> {
        const adultCount = await this.getCount(this.occupancyAdult);

        // Set rooms = adults trước (đây là boundary)
        await this.setCount(this.roomPaxPlusButton, this.roomPaxMinusButton, this.occupancyRoom, adultCount);

        await this.roomPaxPlusButton.click();

        const warningVisible = await this.roomExceedsAdultWarning.isVisible();
        const roomCountAfter = await this.getCount(this.occupancyRoom);

        return { warningVisible, roomCount: roomCountAfter };
    }





}

