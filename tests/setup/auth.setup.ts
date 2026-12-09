import {chromium} from 'playwright';
import {env} from '../../src/config/env.config';

async function saveAuthState() {
    const browser =await chromium.launch({ headless: false });
    const context =await browser.newContext();
    const page = await context.newPage();
    await page.goto(env.baseUrl);
    await page.locator('#login-username').fill(env.qaUsername);
    await page.locator('#login-submit_button').click();
    await page.locator('#login-password').fill(env.qaPassword);
    await page.locator('#login-submit_button').click();
    
    await context.storageState({path : 'storageState.json'});
    await browser.close();
}

saveAuthState();

