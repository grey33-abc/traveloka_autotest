

import { filterData, filterSection, priceDisplayOptions, priceRange, searchData, sortOptions } from "../fixtures/filter-data";
import { test, expect } from "../fixtures/test-fixture";

test.describe('Filter Functionality', () => {

    const { destination, checkIn, checkOut, adults, children, rooms, childrenAges } = searchData[0];

    test.beforeEach(async ({ homePageForHotelTab, searchBar }) => {

        // await homePageForHotelTab.page.waitForTimeout(5000);
        // step 1: navigate to home page
        await homePageForHotelTab.goTo('/');

        await homePageForHotelTab.authForm.closeIfVisible();

        // step 2: perform search
        await searchBar.search(destination, checkIn, checkOut, adults, children, rooms, childrenAges);

    })

    test('Verify Recent Filter display and apply recent filter', async ({ searchResultPage }) => {

        const firstFilter = filterData.accommodationType[0];
        const secondFilter = filterData.popularFacilities[3];
        const thirdFilter = filterData.uniqueFacilities[3];

        const countBefore = await searchResultPage.getPropertyCount();

        // step 1: Choose some filters for the first time
        await searchResultPage.checkFilter(firstFilter);
        await searchResultPage.checkFilter(secondFilter);
        await searchResultPage.checkFilter(thirdFilter);


        // vp1: Verify Recent Filter section appears with the correct filter tags
        expect(await searchResultPage.isRecentFilterSectionVisible()).toBeTruthy();
        const recentTags = await searchResultPage.getRecentFilterTags();
        // console.log('Recent Filter Tags:', recentTags);
        expect(recentTags).toContain(firstFilter);
        expect(recentTags).toContain(secondFilter);
        expect(recentTags).toContain(thirdFilter);

        // vp2: Verify checkbox state is correct after applying filters
        expect(await searchResultPage.isFilterChecked(firstFilter)).toBe(true);
        expect(await searchResultPage.isFilterChecked(secondFilter)).toBe(true);
        expect(await searchResultPage.isFilterChecked(thirdFilter)).toBe(true);

        // vp3: Verify property count is updated after applying filters
        await searchResultPage.waitForPropertyCountToChange(countBefore);
        const countAfter = await searchResultPage.getPropertyCount();
        expect(countAfter).not.toBe(countBefore);

    })

    test('Verify clear, update, and remove Recent Filter tags', async ({ searchResultPage }) => {

        const defaultCount = await searchResultPage.getPropertyCount();
        const firstFilter = filterData.accommodationType[0];
        const secondFilter = filterData.popularFacilities[3];
        const thirdFilter = filterData.uniqueFacilities[3];

        // step 1: Apply first filter
        await searchResultPage.checkFilter(firstFilter);

        // vp1: Verify Recent Filter section appears with the correct filter tag and the corresponding checkbox is checked
        expect(await searchResultPage.isRecentFilterSectionVisible()).toBeTruthy();
        const recentTags = await searchResultPage.getRecentFilterTags();
        expect(recentTags).toContain(firstFilter);
        expect(await searchResultPage.isFilterChecked(firstFilter)).toBe(true);

        // step 2: Click x icon on the Villa tag
        await searchResultPage.removeRecentFilterTag(firstFilter);

        // vp2: Verify the Villa tag is removed from Recent Filter section and the corresponding filter is unchecked
        const updatedRecentTags = await searchResultPage.getRecentFilterTags();
        expect.soft(updatedRecentTags).not.toContain(firstFilter);
        expect.soft(await searchResultPage.isFilterChecked(firstFilter)).toBe(false);

        // step 3: apply a new filter
        await searchResultPage.checkFilter(secondFilter);

        // vp3: Verify the new filter tag is added to Recent Filter section and the corresponding checkbox is checked
        const finalRecentTags = await searchResultPage.getRecentFilterTags();
        expect(finalRecentTags).toContain(secondFilter);
        expect(await searchResultPage.isFilterChecked(secondFilter)).toBe(true);

        // step 4: Click Clear Recent Filter button
        await searchResultPage.clearRecentFilters();

        // vp4: Verify results return to default (no filter applied) and Recent Filter section has no active tags
        const countAfterClear = await searchResultPage.getPropertyCount();
        expect(countAfterClear).toBe(defaultCount);

        // step 5: Select a filter and then click the same filter to uncheck
        await searchResultPage.checkFilter(thirdFilter);
        await searchResultPage.uncheckFilter(thirdFilter);

        // vp5: Verify the checkbox is unchecked and the filter tag is not active in Recent Filter section
        expect(await searchResultPage.isFilterChecked(thirdFilter)).toBe(false);
        expect(await searchResultPage.isRecentFilterSectionVisible()).toBe(true);
        expect(await searchResultPage.getPropertyCount()).toBe(defaultCount);

    });

    test('Verify price range filter with input', async ({ searchResultPage }) => {
        const maxPrice = 24000000;
        const maxPriceAdjusted = 23920000; // Giá tối đa sau khi hệ thống tự điều chỉnh
        const inputValue = priceRange[2];
        const minStyleBefore = await searchResultPage.getSliderThumbStyle(0);
        const maxStyleBefore = await searchResultPage.getSliderThumbStyle(1);
        const defaultCount = await searchResultPage.getPropertyCount();

        // step 1: Enter price into input fields
        await searchResultPage.setPriceRange(inputValue.min, inputValue.max);

        // vp1: verify min and max slider position and result are changed
        expect(await searchResultPage.isMinSliderMoved(minStyleBefore)).toBe(true);
        expect(await searchResultPage.isMaxSliderMoved(maxStyleBefore)).toBe(true);
        expect(await searchResultPage.getPropertyCount()).not.toBe(defaultCount);

        // step 2: Click Reset button
        await searchResultPage.resetPriceFilter();

        // vp2: verify slider position is reset and results return to default
        expect(await searchResultPage.isMinSliderMoved(minStyleBefore)).toBe(false);
        expect(await searchResultPage.isMaxSliderMoved(maxStyleBefore)).toBe(false);
        expect(await searchResultPage.getPropertyCount()).toBe(defaultCount);

        // step 3: Enter a non-numeric input 
        await searchResultPage.priceMinInput.fill('abc');
        await searchResultPage.page.keyboard.press('Enter');

        // vp3: verify input is either reset to default or ignored, and results are not changed
        expect(await searchResultPage.getValueLowerPriceInput()).toBeGreaterThanOrEqual(0);
        expect(await searchResultPage.getPropertyCount()).toBe(defaultCount);

        // step 4: Enter a special character input
        await searchResultPage.priceMinInput.fill('@#$%');
        await searchResultPage.page.keyboard.press('Enter');

        // vp4: verify input is either reset to default or ignored, and results are not changed
        expect(await searchResultPage.getValueLowerPriceInput()).toBeGreaterThanOrEqual(0);
        expect(await searchResultPage.getPropertyCount()).toBe(defaultCount);

        // step 5: Enter a large number input into min field that exceeds max price
        await searchResultPage.priceMinInput.fill('25000000');
        await searchResultPage.page.keyboard.press('Enter');

        // vp5: Verify price automatically adjusts to a valid range which is 23920000 and results are updated accordingly
        expect(await searchResultPage.getValueLowerPriceInput()).toBe(maxPriceAdjusted)
        expect(await searchResultPage.getPropertyCount()).not.toBe(defaultCount);
        expect(await searchResultPage.isMinSliderMoved(minStyleBefore)).toBe(true);

        // step 6: Enter a large number input into max field that exceeds max price
        await searchResultPage.priceMaxInput.fill('30000000');
        await searchResultPage.page.keyboard.press('Enter');

        // step 7: Click Reset button to reset price filter before next step
        await searchResultPage.resetPriceFilter();

        // vp6: Verify price automatically adjusts to a valid range which is 24000000 and results are updated accordingly
        expect(await searchResultPage.getValueUpperPriceInput()).toBe(maxPrice);
        expect(await searchResultPage.getPropertyCount()).toBe(defaultCount);
        expect(await searchResultPage.isMaxSliderMoved(maxStyleBefore)).not.toBe(true);

    });

    test('Verify filter section expand/collapse and See All/See Less functionality', async ({ searchResultPage }) => {
        const section = filterSection[5];


        // vp 1: Verify filter section is expanded by default 
        expect(await searchResultPage.isFilterSectionExpanded(section)).toBe(true);

        // step 1: Click to collapse the filter section
        await searchResultPage.toggleFilterSection(section);

        // vp2: Verify the filter section is collapsed and filter options are hidden
        expect(await searchResultPage.isFilterSectionExpanded(section)).toBe(false);

        // step 2: Click to expand the filter section
        await searchResultPage.toggleFilterSection(section);

        // vp3: Verify the filter section is expanded and filter options are visible
        expect(await searchResultPage.isFilterSectionExpanded(section)).toBe(true);

        // step 3: Click See All button if available
        const countBefore = await searchResultPage.getFilterOptionCount(section);
        console.log('Count before clicking See All:', countBefore);
        await searchResultPage.clickSeeAll(section);
        const countAfter = await searchResultPage.getFilterOptionCount(section);
        console.log('Count after clicking See All:', countAfter);
        expect(countAfter).toBeGreaterThan(countBefore);

        // step 4: Click See Less button
        await searchResultPage.clickSeeLess(section);
        const countAfterSeeLess = await searchResultPage.getFilterOptionCount(section);
        console.log('Count after clicking See Less:', countAfterSeeLess);

        // vp4: Verify filter options are reduced to default number after clicking See Less
        expect(countAfterSeeLess).toBeLessThan(countAfter);
        expect(countAfterSeeLess).toBe(countBefore);

    });

    test('Verify sorting functionality', async ({ searchResultPage }) => {
        const defaultOption = sortOptions[3];

        // vp1: Verify default sorting option is applied
        const defaultSort = await searchResultPage.getSelectedSortOption();
        expect(defaultSort).toBe(defaultOption);

        // step 1: Change each sorting option and verify results are sorted accordingly
        for (const option of sortOptions) {
            await searchResultPage.sortBy(option);
            expect(await searchResultPage.getSelectedSortOption()).toContain(option);

            if (option === 'Lowest Price') {
                const prices = await searchResultPage.getFirstNPrices(3);
                console.log('Prices for Lowest Price sorting:', prices[0]);
                console.log('Prices for Lowest Price sorting:', prices[1]);
                console.log('Prices for Lowest Price sorting:', prices[2]);

                // Verify the first price is less than or equal to the second price (if there are at least 2 prices)
                if (prices.length >= 2) {
                    expect(prices[0]).toBeLessThanOrEqual(prices[1]);
                }
            }

            if (option === 'Highest Price') {
                const prices = await searchResultPage.getFirstNPrices(3);
                console.log('Prices for Highest Price sorting:', prices[0]);
                console.log('Prices for Highest Price sorting:', prices[1]);
                console.log('Prices for Highest Price sorting:', prices[2]);

                // Verify the first price is greater than or equal to the second price (if there are at least 2 prices)
                if (prices.length >= 2) {
                    expect(prices[0]).toBeGreaterThanOrEqual(prices[1]);
                }
            }

            if (option === 'Review Score') {
                const scores = await searchResultPage.getFirstNReviewScores(3);
                console.log('Review Scores for Review Score sorting:', scores[0]);
                console.log('Review Scores for Review Score sorting:', scores[1]);
                console.log('Review Scores for Review Score sorting:', scores[2]);
                if (scores.length >= 2) {
                    expect(scores[0]).toBeGreaterThanOrEqual(scores[1]);
                }
            }



        }

        // step 2: Choose Villa and then sort by Lowest Price
        await searchResultPage.checkFilter(filterData.accommodationType[0]);
        await searchResultPage.sortBy('Lowest Price');

        // vp2: Verify results are sorted by lowest price and the sorting is applied on the filtered results
        const prices = await searchResultPage.getFirstNPrices(3);
        console.log('Prices for Lowest Price sorting with Villa filter:', prices[0]);
        console.log('Prices for Lowest Price sorting with Villa filter:', prices[1]);
        console.log('Prices for Lowest Price sorting with Villa filter:', prices[2]);
        if (prices.length >= 2) {
            expect(prices[0]).toBeLessThanOrEqual(prices[1]);
        }

    });

    test('Verify price display option functionality', async ({ searchResultPage }) => {

        // vp1: Verify default price display option is applied
        const defaultPriceDisplay = await searchResultPage.getSelectedPriceDisplay();
        expect(defaultPriceDisplay).toBe(priceDisplayOptions[1].substring(0, 60));

        // step 1: Change each price display option and verify the price format is updated accordingly
        for (const option of priceDisplayOptions) {
            const priceBefore = await searchResultPage.getFirstNPrices(1);
            await searchResultPage.setPriceDisplay(option);

            // vp1: Verify dropdown shows selected option
            expect(await searchResultPage.getSelectedPriceDisplay()).toContain(option.substring(0, 60));

            // vp2: Verify price label updated
            if (option !== defaultPriceDisplay) {
                const currentPrice = await searchResultPage.getFirstNPrices(1);
                expect(currentPrice[0]).not.toBe(priceBefore[0]);
            }
        }
    });


});