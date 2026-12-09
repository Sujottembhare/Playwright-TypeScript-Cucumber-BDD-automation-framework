import {World , setWorldConstructor} from '@cucumber/cucumber';
import { Browser , BrowserContext , Page } from 'playwright/test';
import { LoginPage } from '../../src/pages/login.page';
export class CustomWorld extends World {

    browser! : Browser;      // ! used is abhi use nhi kr rhe just declare kiya hai baad me initialize krege.
    context! : BrowserContext; // incognito mode 
    page! : Page;  //browser tab
    loginPage! : LoginPage;  //login page object //loginpage class ka page refer ho rha hai
   
    
}

setWorldConstructor(CustomWorld);