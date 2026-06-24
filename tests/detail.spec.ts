import { Page, Browser, BrowserContext } from "@playwright/test";
import { priceDisplayOptions, searchData } from "../fixtures/filter-data";
import { priceDisplayRoom, tabs } from "../fixtures/room-data";
import { test, expect } from "../fixtures/test-fixture";
import { RoomDetailPage } from "../pages/room/RoomDetailPage";
import { HomePageForHotelTab } from "../pages/home/HomePageForHotelTab";
import { SearchBar } from "../pages/components/SearchBar";
import { SearchResultPage } from "../pages/room/SearchResultPage";
import { formatReview, preferencesReview, sortByReview } from "../fixtures/review-filter-data";

test.describe('Test case for detail page', () => {
    const { destination, checkIn, checkOut, adults, children, rooms, childrenAges } = searchData[0];

    let detailPage: Page;
    let roomDetailPage: RoomDetailPage;

    test.beforeEach(async ({ page, homePageForHotelTab, searchBar }) => {
        const searchResultPage = new SearchResultPage(page);

        await homePageForHotelTab.goTo('/');
        await homePageForHotelTab.authForm.closeIfVisible();

        await searchBar.search(
            destination,
            checkIn,
            checkOut,
            adults,
            children,
            rooms,
            childrenAges
        );

        detailPage = await searchResultPage.openAccommodationDetail(1);

        roomDetailPage = new RoomDetailPage(detailPage);

        await roomDetailPage.authForm.closeIfVisible();
    });


    test('Verify Hotel Detail navigation and global actions', async () => {
        await expect(roomDetailPage.hotelName).toBeVisible();

        await expect(roomDetailPage.lnkOverview).toBeInViewport();
        for (const tab of tabs) {
            await roomDetailPage.clickTab(tab as any);

            let section;

            switch (tab) {
                case 'Rooms':
                    section = roomDetailPage.roomSection;
                    break;
                case 'Location':
                    section = roomDetailPage.locationSection;
                    break;
                case 'Facilities':
                    section = roomDetailPage.facilitiesSection;
                    break;
                case 'Policy':
                    section = roomDetailPage.policySection;
                    break;
                case 'Reviews':
                    section = roomDetailPage.reviewSection;
                    break;
            }

            if (section) {
                await expect(section).toBeInViewport();
            }
        }

        await roomDetailPage.clickCopyLink();

        await roomDetailPage.scrollDown();

        await roomDetailPage.clickBackToTop();

        // tìm vị trí cuộn hiện tại theo chiều dọc 
        const scrollY = await roomDetailPage.page.evaluate(() => window.scrollY);
        expect(scrollY).toBeLessThanOrEqual(100);
    });

    test.describe('Verify Overview section interactions', () => {
        test.beforeEach(async () => {
            // step 1: Click on the Overview tab to ensure we are in the correct section
            await roomDetailPage.clickTab('Overview');

            // vp1: Verify Rating card is displayed in Overview section
            await expect(roomDetailPage.reviewRatingBtn).toBeVisible();
        });
        test('Verify Overview rating card review popup', async () => {

            // step 1: Click a visible rating card in the Overview section
            await roomDetailPage.clickRandomGuestComment();

            // vp2: Verify review popup appears
            expect(await roomDetailPage.isReviewPopupVisible()).toBeTruthy();

            // step 2: Close the review popup
            await roomDetailPage.clickCloseReviewPopup();

            // vp3: Verify review popup is closed
            expect(await roomDetailPage.isReviewPopupVisible()).toBeFalsy();

        });

        test('Verify See Map opens full map from Overview', async () => {
            // step 1: Click See Map
            await roomDetailPage.clickSeeMapbtn();

            // vp1: Verify clicking See Map btn opens full map
            expect(await roomDetailPage.isFullMapIsVisible()).toBeTruthy();

            // step 2: Click exit button to escape from full map
            await roomDetailPage.clickCloseFullMap();

            // vp2: Verify full map is closed
            expect(await roomDetailPage.isFullMapIsVisible()).toBeFalsy();

        });

        test('Verify Overview Read More and Select Room navigation', async () => {
            // step 1: Click Read More in Main Facilities card
            await roomDetailPage.clickReadMoreFacilities();

            // vp1: Verify user is directed to Facility section
            expect(roomDetailPage.facilitiesSection).toBeInViewport();

            // step 2: Click Overview tab
            await roomDetailPage.clickTab('Overview');

            // step 3: Click Read More in summary description if it visible
            await roomDetailPage.clickReadMoreIfVisible();

            // vp3: Verify summary popup is visible
            expect(await roomDetailPage.getAboutTitleByHotelName()).toBeVisible();

            // step 4: Click x button to escape
            await roomDetailPage.clickCloseSummaryPopup();

            // vp4: Verify summary popup is hidden
            expect(roomDetailPage.closeSummaryBtn).toBeHidden();

            // step 5: Click Overview tab
            await roomDetailPage.clickTab('Overview');

            // step 6: Click Select Room
            await roomDetailPage.clickSelectRoom();

            // vp5: Verify user is directed to Rooms section
            expect(roomDetailPage.roomSection).toBeInViewport();
        });

        test('Verify hotel photo gallery viewer', async () => {
            // step 1: Click any photo
            await roomDetailPage.clickRandomGalleryImage();

            // vp1: Verify photo gallery is opened
            expect(roomDetailPage.galleryPopup).toBeInViewport();

            // step 2: Click x icon to close gallery popup
            await roomDetailPage.closeGalleryPopupBtn.click();

            // vp2: Verify the photo viewer is closed
            expect(roomDetailPage.galleryPopup).not.toBeInViewport();
        });
    });

    test.describe('Verify Rooms section interactions', () => {
        test.beforeEach(async () => {
            // step 1: Click on Rooms tab
            await roomDetailPage.clickTab('Rooms');

            // vp1: Verify user is on Room tab
            expect(await roomDetailPage.roomSection).toBeInViewport();
        });

        test('Verify room preference filters', async () => {
            // step 1: Verify room preference chips are displayed
            expect(await roomDetailPage.isPreferenceFilterDisplayed()).toBeTruthy();

            const totalFilters = await roomDetailPage.getPreferenceFilterCount();
            expect(totalFilters).toBeGreaterThan(0);

            // step 2: Select one room preference chip
            await roomDetailPage.selectPreferenceFilter(0);

            // vp1: Verify selected chip state is active
            const roomCountList = await roomDetailPage.getRoomCardCount();
            expect(await roomDetailPage.isPreferenceFilterActive(0)).toBeTruthy();

            // vp2: Verify room list is updated
            const roomCountListAfter = await roomDetailPage.getRoomCardCount();
            expect(roomCountListAfter).toBeLessThanOrEqual(roomCountList);

            // step 3: Select multiple preference chip
            if (totalFilters >= 2) {
                await roomDetailPage.selectPreferenceFilter(1);

                // vp3: Verify multiple chips are active
                const activeCount = roomDetailPage.getActivePreferenceFilterCount();
                expect(await activeCount).toBeGreaterThanOrEqual(2);
            }

            // step 4: Deselect 1 selected chip
            await roomDetailPage.selectPreferenceFilter(0);


            // vp4: Verify chip is deselected
            expect(await roomDetailPage.isPreferenceFilterActive(0)).toBeFalsy();

            // vp 5: Verify room list is updated again
            const roomCountAfterDeselect = await roomDetailPage.getRoomCardCount();
            expect(roomCountAfterDeselect).toBeGreaterThanOrEqual(roomCountList);

            // deselect selected chip
            await roomDetailPage.selectPreferenceFilter(1);
        });

        test('Verify Price Display dropdown', async () => {
            // vp1: Verify default price display option is applied
            const defaultPriceDisplay = await roomDetailPage.getSelectedPriceDisplay();
            // expect(defaultPriceDisplay).toBe(priceDisplayOptions[1].substring(0, 60));
            expect(defaultPriceDisplay).toBe(priceDisplayOptions[1]);


            // vp2: Verify dropdown options are displayed
            expect(await roomDetailPage.isPriceDisplayDropdownVisible()).toBeTruthy();
            await roomDetailPage.priceDisplaySelector.click();

            // step 1: Change each price display option and verify the price format is updated accordingly
            for (const option of priceDisplayRoom) {
                const priceBefore = await roomDetailPage.getFirstNPrices(1);
                await roomDetailPage.setPriceDisplay(option);

                // vp1: Verify dropdown shows selected option
                expect(await roomDetailPage.getSelectedPriceDisplay()).toBe(option);

                // vp2: Verify price label updated
                if (option !== defaultPriceDisplay) {
                    const currentPrice = await roomDetailPage.getFirstNPrices(1);
                    expect(currentPrice[0]).not.toBe(priceBefore[0]);
                }
            }
        });

        test('Verify room card and room option information', async () => {
            // vp1: Verify room card is displayed
            await expect(roomDetailPage.firstRoomCard).toBeVisible();

            // vp2: Verify room name, image, and room features are displayed
            await expect(roomDetailPage.firstRoomCardInfo).toBeVisible();
            await expect(roomDetailPage.firstRoomCardCarousel.locator('xpath=.//img').first()).toBeVisible();

            // step 1: Click next room image
            await roomDetailPage.clickNextRoomImage();

            // step 2: Click previous room image
            await roomDetailPage.clickPrevRoomImage();


            // vp3: Verify room option information is displayed
            await expect(roomDetailPage.firstRoomOptionBreakfast).toBeVisible();
            await expect(roomDetailPage.firstRoomOptionDetail).toBeVisible();

            // vp4: Verify price, occupancy, policy and Choose button are displayed
            await expect(roomDetailPage.firstRoomOptionPrice).toBeVisible();
            await expect(roomDetailPage.firstRoomOptionOccupancy).toBeVisible();
            await expect(roomDetailPage.firstRoomOptionChooseBtn).toBeVisible();

        });

        test('Verify room detail popup and Choose room navigation', async () => {
            // step 1: Click see room details
            await roomDetailPage.clickSeeRoomDetails();

            // vp1: verify room detail popup is opened and room info í displayed
            expect(await roomDetailPage.isRoomDetailPopupVisible()).toBeTruthy();

            // step 2: Navigate room photos in popup and verify photo changes
            const altBefore = await roomDetailPage.getPopupCurrentImageAlt();
            await roomDetailPage.clickNextInPopup();
            const altAfter = await roomDetailPage.getPopupCurrentImageAlt();
            expect(altAfter).not.toBe(altBefore);

            await roomDetailPage.clickPrevInPopup();
            const altBack = await roomDetailPage.getPopupCurrentImageAlt();
            expect(altBack).toBe(altBefore);

            // step 3: Click see room options
            await roomDetailPage.clickSeeRoomOptions();

            // vp2: Verify popup is closed and room options are visible
            expect(await roomDetailPage.isRoomDetailPopupVisible()).toBeFalsy();
            await expect(roomDetailPage.firstRoomCard).toBeVisible();

            // step 4: Click Choose button
            await roomDetailPage.firstRoomOptionChooseBtn.click();

            // vp3: Verify user is navigated to Review Booking page
            await roomDetailPage.page.waitForURL(/\/booking\//);
            expect(roomDetailPage.page.url()).toContain('/booking/');
            await roomDetailPage.page.goBack();
        });
    });

    test.describe('Verify location section interactions', () => {
        test.beforeEach(async () => {
            // step 1: Click on Location tab
            await roomDetailPage.clickTab('Location');

            // vp1: Verify user is on Location tab
            expect(roomDetailPage.locationSection).toBeInViewport();
        });
        test('Verify location section and basic full map behavior', async () => {
            // vp1: Verify hotel address is displayed
            await expect(roomDetailPage.accomAddress).toBeVisible();

            // vp2: Verify map preview is displayed
            await expect(roomDetailPage.locationMapPreview).toBeVisible();

            // vp3: Verify nearby places are displayed
            await expect(roomDetailPage.locationLandmarks).toBeVisible();

            // step 1: Click Read more if location description is collapsed

            await roomDetailPage.clickReadMoreLocation();

            // vp4: Verify location description expands
            expect(await roomDetailPage.isLocationDescriptionExpanded()).toBeTruthy();

            // step 2: Click Read less
            await roomDetailPage.locationReadLessBtn.click();

            // vp5: Verify location description collapses
            expect(await roomDetailPage.isLocationDescriptionExpanded()).toBeFalsy();

            // step 3: Click discover more places
            await roomDetailPage.clickDiscoverMorePlaces();

            // vp6: Verify full map is opened
            expect(await roomDetailPage.isFullMapIsVisible()).toBeTruthy();

            // step 4: Click exit map
            await roomDetailPage.clickCloseFullMap();

            // vp7: Verify user returns to Location section
            await expect(roomDetailPage.locationSection).toBeInViewport();

        });


    });

    test.describe('Verify facilities section interactions', () => {
        test.beforeEach(async () => {
            // step 1: Click on Facilities tab
            await roomDetailPage.clickTab('Facilities');

            // vp1: Verify user is on Facilities tab
            expect(await roomDetailPage.facilitiesSection).toBeInViewport();
        });

        test('Verify facilities section and facility photo viewer', async () => {
            // step 1: Click a facility photo thumnail
            const categoryName = await roomDetailPage.getCategoryTextInThumbnail();
            // console.log('old: ' + categoryName);
            await roomDetailPage.firstPhotoFacility.click();

            // vp1: Verify photo viewer is opened
            expect(roomDetailPage.galleryPopup).toBeVisible();

            // step 2: Click next and previous photo and verify photo changes
            const altBefore = await roomDetailPage.getPopupCurrentImageAlt();
            await roomDetailPage.navigateRightGalleryPopup.click();
            const altAfter = await roomDetailPage.getPopupCurrentImageAlt();
            expect(altAfter).not.toBe(altBefore);

            await roomDetailPage.navigateLeftGalleryPopup.click();
            const altBack = await roomDetailPage.getPopupCurrentImageAlt();
            expect(altBack).toBe(altBefore);

            // step 3: Change photo category
            const categoryCount = await roomDetailPage.getGalleryCategoryCount();
            if (categoryCount >= 2) {
                await roomDetailPage.switchGalleryCategory(1);
                const newCategoryText = await roomDetailPage.getGalleryCategoryText(1);
                expect(newCategoryText).not.toBe(categoryName);
            }

            // step 4: Close gallery popup
            await roomDetailPage.closeGalleryPopupBtn.click();

            // vp 4: Verify user returns to Facilities section
            expect(await roomDetailPage.facilitiesSection).toBeVisible();

        });
    });
    test.describe('Verify policy section', () => {
        test.beforeEach(async () => {
            // step 1: Click on Policy tab
            await roomDetailPage.clickTab('Policy');

            // vp1: Verify user is on Policy tab
            expect(roomDetailPage.policySection).toBeInViewport();

        });

        test('Verify FAQ preview and full FAQ panel', async () => {
            // step 1: Verify FAQ preview is displayed
            await roomDetailPage.faqPreview.click();

            // step 2: Click the first faq
            await roomDetailPage.firstFaqitem.click();

            // vp1: Verify faq answer is displayed
            expect(await roomDetailPage.isFaqItemExpanded()).toBeTruthy();

            // step 3: Collapse the Faq item
            await roomDetailPage.closeFirstFaq.click();

            // vp2: Verify fag answer is collapsed
            expect(await roomDetailPage.isFaqItemExpanded()).toBeFalsy();

            // step 4: Click see all FAQ
            await roomDetailPage.seeAllFaq.click();

            // vp3: Verify full faq panel is opened
            expect(roomDetailPage.faqPanel).toBeVisible();

            // step 5: Close faq panel
            await roomDetailPage.closePanelBtn.click();

            // vp4: Verify user returns to policy section
            expect(roomDetailPage.policySection).toBeVisible();

        });
    })

    test.describe('Verify review section interactions', () => {
        test.beforeEach(async () => {
            // step 1: Click on Reviews tab
            await roomDetailPage.clickTab('Reviews');

            // vp1: Reviews tab appears with review summary
            await expect(roomDetailPage.reviewSection).toBeInViewport();

        });

        test('Verify reviews section filter interactions', async () => {
            // vp1: verify review cards are displayed
            await expect(roomDetailPage.reviewList).toBeVisible();

            // step 1: select a review sort option and verify review list is displayed according to filter

            for (const option of sortByReview) {
                await roomDetailPage.sortBy(option);
                expect(await roomDetailPage.getSelectedSortOption()).toContain(option);

                if (option === sortByReview[0]) {
                    const times = await roomDetailPage.getFirstNReviewTimes(3);
                    console.log('Most recent sorting:', times[0]);
                    console.log('Most recent sorting:', times[1]);
                    console.log('Most recent sorting:', times[2]);

                    for (let i = 0; i < times.length - 1; i++) {
                        expect(times[i]).toBeLessThanOrEqual(times[i + 1]);
                    }
                }

                if (option === sortByReview[1]) {
                    const count = await roomDetailPage.getFirstNHelpfulCounts(3);
                    console.log('Most helpful sorting:', count[0]);
                    console.log('Most helpful sorting:', count[1]);
                    console.log('Most helpful sorting:', count[2]);
                    for (let i = 0; i < count.length - 1; i++) {
                        expect.soft(count[i]).toBeGreaterThanOrEqual(count[i + 1]);
                    }
                }

                if (option === sortByReview[2]) {
                    const scores = await roomDetailPage.getFirstNReviewRatings(3);
                    console.log('Rating (High to Low) sorting:', scores[0]);
                    console.log('Rating (High to Low) sorting:', scores[1]);
                    console.log('Rating (High to Low) sorting:', scores[2]);
                    for (let i = 0; i < scores.length - 1; i++) {
                        expect(scores[i]).toBeGreaterThanOrEqual(scores[i + 1]);
                    }
                }

                if (option === sortByReview[3]) {
                    const scores = await roomDetailPage.getFirstNReviewRatings(3);
                    console.log('Rating (Low to High) sorting:', scores[0]);
                    console.log('Rating (Low to High) sorting:', scores[1]);
                    console.log('Rating (Low to High) sorting:', scores[2]);
                    for (let i = 0; i < scores.length - 1; i++) {
                        expect(scores[i]).toBeLessThanOrEqual(scores[i + 1]);
                    }
                }
            }

            // step 2: select a review format filter and verify filter is applied
            for (const option of formatReview) {
                await roomDetailPage.sortByFormat(option);
                expect(await roomDetailPage.getSelectedSortByFormat()).toContain(option);
            }

        })
        test('Verify preferences filter interactions', async () => {
            // step 3: select a traveler preference filter
            await roomDetailPage.preferenceDropdown.click();
            const beforeReset = await roomDetailPage.getNumberReviews();
            await roomDetailPage.selectPreferencesFilterChip(preferencesReview.Category[2]);

            // vp4: verify review list is updated
            const afterSelect = await roomDetailPage.getNumberReviews();
            await roomDetailPage.btnApplyPref.click();
            expect(afterSelect).not.toBe(beforeReset);
            const cate = await roomDetailPage.getFirstNCategory(3);
            expect(cate.every(c => c === preferencesReview.Category[2])).toBeTruthy();

            // step 4: click reset filter
            await roomDetailPage.preferenceDropdown.click();
            await roomDetailPage.btnResetInPref.click();
            await roomDetailPage.preferenceDropdown.click();
            const afterReset = await roomDetailPage.getNumberReviews();

            // vp5: verify preferences are reset to original filters
            expect(afterReset).toBe(beforeReset);
        })

        test('Verify changing page interactions', async () => {
            // step 1: change reviews per page
            const beforeChangePage = await roomDetailPage.getFirstReviewItem();
            await roomDetailPage.nextPageBtn.click();

            // vp1: verify page is changed
            const afterChangePage = await roomDetailPage.getFirstReviewItem();
            console.log(afterChangePage);
            expect(beforeChangePage).not.toBe(afterChangePage);
        })
    });


});