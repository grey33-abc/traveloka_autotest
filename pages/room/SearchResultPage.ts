import { Page, expect } from "@playwright/test";
import { BasePage } from "../base/BasePage";


export class SearchResultPage extends BasePage {
    readonly propertyCountLabel = this.page.getByText('properties found');
    readonly recentFilterSection = this.page.getByTestId('filter-container').getByTestId('price-range-card');
    readonly clearRecentFilterButton = this.page.getByTestId('reset-filter');

    readonly priceMinInput = this.page.getByTestId('filter-container').getByTestId('tvat-priceLowerBound');
    readonly priceMaxInput = this.page.getByTestId('filter-container').getByTestId('tvat-priceUpperBound');
    readonly priceResetButton = this.page.getByRole('button', { name: 'Reset' });

    readonly sortDropdown = this.page.getByTestId('sort-dropdown').getByTestId('selected-dropdown-item');
    readonly priceDisplayDropdown = this.page.getByTestId('price-display-dropdown').getByTestId('selected-dropdown-item');

    readonly durationDisplay = this.page.getByTestId('date-range').locator('xpath=following-sibling::div');


    constructor(page: Page) {
        super(page);
    }

    private getCheckbox(label: string, sectionLabel?: string) {
        // Chuyển đổi label thành định dạng data-testid (VD: "Hair Dryer" -> "HAIR_DRYER", "Family/Kid friendly" -> "FAMILY_KID_FRIENDLY")
        const testId = label.toUpperCase().replace(/[\s/]+/g, '_');
        if (sectionLabel) {
            return this.getFilterSection(sectionLabel).getByTestId(testId);
        }
        return this.page.getByTestId(testId);
    }

    private getFilterSection(sectionLabel: string) {
        const testId = sectionLabel.toUpperCase().replace(/[\s/]+/g, '_');
        return this.page.getByTestId(`category-filter-${testId}`);
    }

    async checkFilter(label: string, sectionLabel?: string) {
        const checkbox = this.getCheckbox(label, sectionLabel);

        // 1. Kiểm tra xem aria-checked nằm trên chính element hay element con
        let isChecked = await checkbox.first().getAttribute('aria-checked');
        if (isChecked === null) {
            const childCheckbox = checkbox.locator('[aria-checked]');
            if (await childCheckbox.count() > 0) {
                isChecked = await childCheckbox.first().getAttribute('aria-checked');
            }
        }
        // 2. Nếu chưa check (false) hoặc không có thuộc tính này (null), tiến hành click
        if (isChecked === 'false' || isChecked === null) {
            await checkbox.first().click();
        }
    }



    async uncheckFilter(label: string, sectionLabel?: string) {
        const checkbox = this.getCheckbox(label, sectionLabel);

        let isChecked = await checkbox.first().getAttribute('aria-checked');
        if (isChecked === null) {
            const childCheckbox = checkbox.locator('[aria-checked]');
            if (await childCheckbox.count() > 0) {
                isChecked = await childCheckbox.first().getAttribute('aria-checked');
            }
        }

        // Nếu đã check (true) thì click để bỏ check
        if (isChecked === 'true') {
            await checkbox.first().click();
        }
    }

    async isFilterChecked(label: string, sectionLabel?: string): Promise<boolean> {
        const checkbox = this.getCheckbox(label, sectionLabel);
        let isChecked = await checkbox.first().getAttribute('aria-checked');
        if (isChecked === null) {
            const childCheckbox = checkbox.locator('[aria-checked]');
            return await childCheckbox.first().getAttribute('aria-checked') === 'true';
        }
        return isChecked === 'true';
    }



    async getPropertyCount(): Promise<string> {
        return await this.propertyCountLabel.textContent() || '';
    }

    async waitForPropertyCountToChange(oldCount: string) {
        // Tự động đợi (chờ tối đa 5s) cho đến khi số lượng phòng cập nhật mới (khác với số cũ)
        await expect(this.propertyCountLabel).not.toHaveText(oldCount);
    }

    async clearRecentFilters() {
        await this.clearRecentFilterButton.click();
    }

    async clickRecentFilterTag(label: string) {
        await this.page.getByTestId('recent-item-MERCH_CUSTOM_FILTER_VN_F').getByText(label).click();
    }

    async getRecentFilterTags(): Promise<string[]> {
        const tags = await this.page.getByTestId('recent-items-container').locator("div").allTextContents();
        return tags.map(tag => tag.trim()).filter(tag => tag.length > 0);
    }

    async isRecentFilterSectionVisible(): Promise<boolean> {
        return await this.recentFilterSection.isVisible();
    }

    async removeRecentFilterTag(label: string) {
        await this.page
            .locator('[data-testid^="recent-item-"]')
            .filter({ hasText: label })
            .locator('[data-id="IcSystemCrossClose"]')
            .click();
    }




    async setPriceRange(min: number, max: number) {
        await this.priceMinInput.clear();
        await this.priceMinInput.fill(min.toString());
        await this.priceMaxInput.clear();
        await this.priceMaxInput.fill(max.toString());
        await this.page.keyboard.press('Enter');
    }

    async resetPriceFilter() {
        await this.priceResetButton.first().click();
    }


    async getValueLowerPriceInput(): Promise<number> {
        const value = await this.priceMinInput.inputValue();
        return parseInt(value.replace(/\./g, ''));
    }

    async getValueUpperPriceInput(): Promise<number> {
        const value = await this.priceMaxInput.inputValue();
        return parseInt(value.replace(/\./g, ''));
    }

    async getSliderThumbStyle(thumbIndex: 0 | 1): Promise<string> {
        return await this.page
            .getByTestId(`slider-thumb-${thumbIndex}`)
            .first()
            .getAttribute('style') || '';
    }

    async isMinSliderMoved(styleBefore: string): Promise<boolean> {
        return await this.getSliderThumbStyle(0) !== styleBefore;
    }

    async isMaxSliderMoved(styleBefore: string): Promise<boolean> {
        return await this.getSliderThumbStyle(1) !== styleBefore;
    }

    async toggleFilterSection(sectionLabel: string) {
        await this.getFilterSection(sectionLabel).getByTestId('toggle-expand').click();
    }

    async isFilterSectionExpanded(sectionLabel: string): Promise<boolean> {
        const style = await this.getFilterSection(sectionLabel).getByTestId('toggle-expand').getAttribute('style');
        return style?.includes('rotate(180deg)') ?? false; // open: 180
    }

    async clickSeeAll(sectionLabel: string) {
        await this.getFilterSection(sectionLabel).getByTestId('toggle-see-all').click();
    }

    async clickSeeLess(sectionLabel: string) {
        await this.getFilterSection(sectionLabel).getByText('See Less').click();
    }

    async getFilterOptionCount(sectionLabel: string): Promise<number> {
        return await this.getFilterSection(sectionLabel).getByTestId('item-container').locator(">div").count();
    }

    async sortBy(option: string) {
        await this.sortDropdown.click();
        await this.page
            .getByTestId('inline-sort-dropdown-items')
            .getByText(option, { exact: true })
            .first()
            .click({ force: true });
        await expect(this.sortDropdown).toContainText(option, { timeout: 10000 });
    }

    async getSelectedSortOption(): Promise<string> {
        return await this.sortDropdown.textContent() || '';
    }

    async getFirstNPrices(n: number): Promise<number[]> {
        const priceElements = this.page.getByTestId('tvat-hotelPrice');
        const count = Math.min(await priceElements.count(), n);
        const prices: number[] = [];

        for (let i = 0; i < count; i++) {
            const text = await priceElements.nth(i).textContent() || '';
            prices.push(parseInt(text.replace(/\./g, '').replace(/[^0-9]/g, '')));
        }
        return prices;
    }

    async getFirstNReviewScores(n: number): Promise<number[]> {
        const scoreElements = this.page.getByTestId('tvat-ratingScore');
        const count = Math.min(await scoreElements.count(), n);
        const scores: number[] = [];

        for (let i = 0; i < count; i++) {
            const text = await scoreElements.nth(i).textContent() || '';
            scores.push(parseFloat(text.trim()));
        }
        return scores;
    }

    async setPriceDisplay(option: string) {
        await this.priceDisplayDropdown.click();
        await this.page
            .getByTestId('price-display-dropdown-items')
            .getByText(option, { exact: true })
            .first()
            .click({ force: true })
        await expect(this.priceDisplayDropdown).toContainText(option.substring(0, 60), { timeout: 10000 });
    }

    async getSelectedPriceDisplay(): Promise<string> {
        return await this.priceDisplayDropdown.textContent() || '';
    }

    async selectAccommodation(index: number) {
        await this.page.locator(`//div[contains(@data-index,${index - 1})]`).click();
    }

    async openAccommodationDetail(index: number): Promise<Page> {
        const [detailPage] = await Promise.all([
            this.page.context().waitForEvent('page'),
            this.selectAccommodation(index),
        ]);

        await detailPage.waitForLoadState('domcontentloaded');
        await expect(detailPage).toHaveURL(/\/en-vn\/hotel\/detail/);

        return detailPage;
    }
}