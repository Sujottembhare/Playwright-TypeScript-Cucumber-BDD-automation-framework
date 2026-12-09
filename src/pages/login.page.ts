import {Page ,Locator} from '@playwright/test';
import { BasePage } from './base.page';
import {env} from '../config/env.config';
import { Logger } from '../utils/logger';   

export class LoginPage extends BasePage { 
    readonly usernameInput: Locator; //declaration
    readonly passwordInput: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) {    //intialization of variables
        super(page);  // Call the constructor of the BasePage to initialize the page property (ambuiguity resolve krne ke liye)
        this.usernameInput = page.locator('#login-username'); //css this. se readonly variable ko access kr rhe hai
        this.passwordInput = page.locator('#login-password');//css
        this.loginButton = page.locator('#login-submit_button');
    }

    async gotoLoginPage(){
        await Logger.info("Navigating to login page");
        await this.navigate(env.baseUrl);
        await this.page.waitForURL(env.baseUrl);
    }


    async login(username: string, password: string) {
        await Logger.info("enter username");
        await this.fill(this.usernameInput, username);
        await Logger.info("click continue button");
        await this.click(this.loginButton);
        await Logger.info("enter password");
        await this.fill(this.passwordInput, password);
        await Logger.info("click login button");
         await this.click(this.loginButton);
    };
    
}
