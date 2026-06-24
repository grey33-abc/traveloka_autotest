import { searchData } from "../fixtures/filter-data";
import { expect, test } from "../fixtures/test-fixture";


test.describe('Hotel Search', () => {
    const { destination, checkIn, checkOut, adults, children, rooms, childrenAges } = searchData[0];

    test.beforeEach(async ({ homePageForHotelTab }) => {
        await homePageForHotelTab.goTo('/');

        await homePageForHotelTab.authForm.closeIfVisible();

    });

    test('Verify hotel search with full valid criteria', async ({ homePageForHotelTab }) => {
        // vp1: Verify hotel tab is active by default and search widget is displayed
        expect(await homePageForHotelTab.serviceNavigationTabs.isTabActive('Hotels')).toBeTruthy();

        // step 1: enter values in each field and click search
        await homePageForHotelTab.searchBar.search(destination, checkIn, checkOut, adults, children, rooms, childrenAges);

        // vp2: verify user is redirected to search result page
        await homePageForHotelTab.page.waitForLoadState('domcontentloaded');
        expect(homePageForHotelTab.page.url()).toContain('hotel');

    })

    test('Verify destination input, autocomplete, recent search and invalid input', async ({ homePageForHotelTab, searchBar }) => {


        await homePageForHotelTab.page.evaluate(() => window.scrollTo(0, 500)); // scroll xuống 500px

        // step 2: click search without destination
        await homePageForHotelTab.searchBar.clickSearch();

        // vp2: verify validation message is displayed
        await expect(homePageForHotelTab.searchBar.requireField).toBeVisible();

        // step 1: click destination input
        await homePageForHotelTab.searchBar.openLocation();

        // vp1: verify placeholder text is displayed 
        const placeholder = await homePageForHotelTab.searchBar.destinationField.getAttribute('placeholder') || '';
        expect(placeholder).toContain('City, hotel, place to go');

        // step 3: click destination input again
        await homePageForHotelTab.searchBar.openLocation();

        // step 4: Type city keyword Da Nang
        await homePageForHotelTab.page.keyboard.type(destination);

        // vp3:  verify city suggestion list is displayed
        await expect(homePageForHotelTab.searchBar.citySuggestionList).toBeVisible();

        // step 5: Select city suggestion 
        await homePageForHotelTab.searchBar.citySuggestion.click();

        // vp4: verify selected destination is populated in input
        const value = await homePageForHotelTab.searchBar.destinationField.getAttribute('value') || '';
        expect(value).toContain(destination);

        // step 6: click search
        await homePageForHotelTab.searchBar.clickSearch();

        // step 7: back to previous page
        await homePageForHotelTab.page.goBack();

        // step 8: click destination field again
        await homePageForHotelTab.searchBar.openLocation();

        // vp5: Verify recent searches are displayed
        expect(homePageForHotelTab.searchBar.searchHistory).toBeVisible();

        // step 9: click clear recent search action
        await homePageForHotelTab.searchBar.clearHistoryBtn.click();

        // vp6: verify recent searches are cleared
        expect(homePageForHotelTab.searchBar.searchHistory).not.toBeVisible();

        // step 10: enter invalid keywords
        await searchBar.openLocation();
        await searchBar.page.keyboard.type('!@#$%^&*');

        // vp7: verify no-result message is displayed
        expect(homePageForHotelTab.searchBar.emptybanner).toBeVisible();


    })

    test('Verify calendar date selection and validation', async ({ homePageForHotelTab }) => {
        // step 1: Click date field
        await homePageForHotelTab.searchBar.openDatePicker();

        // vp1: verify calendar popup is opened
        expect(homePageForHotelTab.searchBar.calendarPopup).toBeVisible();

        // vp2: verify current month is displayed by default
        const monthName = new Date().toLocaleString('en-US', { month: 'long' }); // "June"
        expect(homePageForHotelTab.searchBar.calendarMonth).toContainText(monthName);

        // step 2: click outside calendar
        await homePageForHotelTab.page.locator('body').click({ position: { x: 0, y: 0 } });;

        // vp2: verify calendar popup is closed
        expect(homePageForHotelTab.searchBar.calendarPopup).not.toBeVisible();

        // step 3: open calendar again, navigate to August 2026 and select checkin and checkout date
        const checkIn = searchData[1].checkIn;
        const checkOut = searchData[1].checkOut;
        await homePageForHotelTab.searchBar.openDatePicker();
        await homePageForHotelTab.searchBar.selectDateRange(checkIn, checkOut);

        // vp3: verify selected date range is applied to date field
        expect(homePageForHotelTab.searchBar.isDateRangeSelected(checkIn, checkOut)).toBeTruthy();

        // step4: click calendar again
        await homePageForHotelTab.searchBar.openDatePicker();

        // step 4: select new checkin date 10/8/2026
        await homePageForHotelTab.searchBar.selectDate(10, 8, 2026);
        await homePageForHotelTab.page.evaluate(() => window.scrollTo(0, 500)); // scroll xuống 500px

        // vp4: verify previous checkout date is reset
        // await homePageForHotelTab.page.waitForLoadState('load', {timeout:1000});
        await homePageForHotelTab.page.waitForLoadState('domcontentloaded');
        expect(await homePageForHotelTab.searchBar.isDateSelectInCalendar(checkIn.day, checkIn.month, checkIn.year)).toBeFalsy();

    });

    test('Verify guest, room selector and child age behaviour', async ({ homePageForHotelTab, searchBar }) => {
        // step 1: click guest/room field
        await homePageForHotelTab.searchBar.openOccupancy();

        // vp1: verify guest popup is opened
        expect(homePageForHotelTab.searchBar.occupancyPopup).toBeVisible();

        // vp2: verify default adult, children and room values are displayed
        const occupancyValue = await homePageForHotelTab.searchBar.getOccupancyValue();
        expect(occupancyValue).toContain('2 Adult(s), 0 Child, 1 Room');

        // step 2: increase adult count and verify adult count updates
        await searchBar.setCount(searchBar.adultPaxPlusButton, searchBar.adultPaxMinusButton, searchBar.occupancyAdult, 3);
        expect(await searchBar.getCount(searchBar.occupancyAdult)).toBe(3);

        // step 3: decrease adult count and verify adult count updates
        await searchBar.setCount(searchBar.adultPaxPlusButton, searchBar.adultPaxMinusButton, searchBar.occupancyAdult, 2);
        expect(await searchBar.getCount(searchBar.occupancyAdult)).toBe(2);

        // step 4: increase children count to 1
        await searchBar.setCount(searchBar.childrenPaxPlusButton, searchBar.childrenPaxMinusButton, searchBar.occupancyChildren, 1);

        // vp3: verify child age dropdown is displayed
        await expect(searchBar.occupancyChildAge).toBeVisible();

        // step 5: open child age dropdonw and select child age
        await searchBar.selectChildAge(1, 8);

        // vp4: verify selected child age is displayed
        expect(await searchBar.occupancyChildAge.inputValue()).toBe('8');

        // step 6: increase room count and verify room count updates
        await searchBar.setCount(searchBar.roomPaxPlusButton, searchBar.roomPaxMinusButton, searchBar.occupancyRoom, 2);
        expect(await searchBar.getCount(searchBar.occupancyRoom)).toBe(2);

        // step 7: decrease room count and verify room count updates
        await searchBar.setCount(searchBar.roomPaxPlusButton, searchBar.roomPaxMinusButton, searchBar.occupancyRoom, 1);
        expect(await searchBar.getCount(searchBar.occupancyRoom)).toBe(1);

        // step 8: try warning is displayed or invalid state is prevented
        const adultCount = await searchBar.getCount(searchBar.occupancyAdult);
        const { warningVisible, roomCount } = await searchBar.tryIncreaseRoomBeyondAdult();
        expect(warningVisible || roomCount <= adultCount).toBeTruthy();

        // step 9: close guest popup
        await searchBar.occupancyDoneButton.click();

        // vp5: verify guest/room popup is closed
        expect(homePageForHotelTab.searchBar.occupancyPopup).not.toBeVisible();
    })

    test('Verify result page keeps selected search criteria', async ({ homePageForHotelTab, searchBar, searchResultPage }) => {

        // select destination, date range and guest value
        await searchBar.search(destination, checkIn, checkOut, adults, children, rooms);

        // vp1: verify search result page is opened
        await searchBar.page.waitForLoadState('domcontentloaded');
        expect(searchBar.page.url()).toContain('hotel');

        // vp2: verify destination on result page equals da lat
        expect(searchBar.page.url()).toContain('Da%20Lat');

        // vp3: verify date range on result page equals selected dates
        await searchBar.dateFieldInResultPage.click();
        expect(searchBar.isDateRangeSelectedInResultPage(checkIn, checkOut)).toBeTruthy();
        await searchBar.page.locator('body').click({ position: { x: 0, y: 0 } });;

        // vp4: verify guest/room summary equals selected values
        const occupancyValue = await searchBar.getOccupancyValueInResultPage();
        expect(occupancyValue).toContain(`${adults} Adult(s), ${children} Child, ${rooms} Room`);

        // vp5: verify stay duration is calculated correctly
        const checkInDate = new Date(checkIn.year, checkIn.month - 1, checkIn.day);
        const checkOutDate = new Date(checkOut.year, checkOut.month - 1, checkOut.day);
        const expectedNights = (checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24);
        // expectedNights = 3

        const stayDuration = await searchResultPage.durationDisplay.textContent();
        expect(stayDuration).toContain(`${expectedNights} Night(s)`);


    })

})
