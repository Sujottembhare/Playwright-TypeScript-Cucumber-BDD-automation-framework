
import {Page,Locator} from 'playwright/test';

export class BasePage 
{
protected page: Page;  //only accessible within the class and its subclasses (login.page.ts)

constructor(page: Page) 
{
this.page = page;
}
     

async navigate(url : string)
{
    await this.page.goto(url);
}

async click(locator : Locator){
    await locator.click();
}

async fill(locator : Locator , value : string){
    await locator.fill(value);
}

async getTitle() : Promise<string>{
    return await this.page.title();
}

async hover(locator:Locator) {
await locator.hover();
}

async scrollIntoView(locator:Locator) {
await locator.scrollIntoViewIfNeeded();
}       
}