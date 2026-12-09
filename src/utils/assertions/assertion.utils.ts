import {expect , Locator , Page} from '@playwright/test';

export class AssertionUtils {

    static async verifyElementVisibility(locator : Locator) {
        await expect(locator).toBeVisible();
    }

    static async verifyText(locator : Locator , expectedText : string) {
        await expect(locator).toHaveText(expectedText);
    }

    static async verifyURL(page : Page , expectedURL : string) {
        await expect(page).toHaveURL(expectedURL);
    }
    static async verifyTitle(page : Page , expectedTitle : string) {
        await expect(page).toHaveTitle(expectedTitle);
    }

}