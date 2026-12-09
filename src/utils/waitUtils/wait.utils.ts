import { Locator, Page } from '@playwright/test';

export class WaitUtils {

static async waitForElementToBeVisible(locator : Locator) {
    await locator.waitFor({ state: 'visible' });
}

static async waitForElementToBeHidden(locator : Locator) {
    await locator.waitFor({ state: 'hidden' }); 
}

static async waitForUrl(page:Page , url : string) {
    await page.waitForURL(url);
}
}