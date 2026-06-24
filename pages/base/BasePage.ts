import { Locator, Page } from '@playwright/test';

type PlaywrightLocator = Locator | string;

export class BasePage {
    readonly page: Page;

    constructor(page: Page){
        this.page = page;
    }

    async goTo(url: string){
        await this.page.goto(url);
    }

    async click(locator: PlaywrightLocator){
        if(typeof locator === 'string'){
            await this.page.click(locator);
        } else {
            await locator.click();
        }
    }

    async fill(locator: PlaywrightLocator){
        if(typeof locator === 'string'){
            await this.page.fill(locator, '');
        } else {
            await locator.fill('');
        }
    }

    async getText(locator: PlaywrightLocator): Promise<string>{
        if(typeof locator === 'string'){
            return await this.page.textContent(locator) || '';
        }   else {
            return await locator.textContent() || '';
        }
    }
}