import { Given , When , Then} from "@cucumber/cucumber"; //gherkin steps
import { expect } from "@playwright/test"; //assertions 
import { CustomWorld } from "../world/custom.world";
import { LoginPage } from "../../src/pages/login.page";  //pom pages 
import { env } from "../../src/config/env.config";
import { AssertionUtils } from "../../src/utils/assertions/assertion.utils";
import { WaitUtils } from "../../src/utils/waitUtils/wait.utils"; //utility classes for wait and assertions
import { user } from "../../src/test-data/user";



         Given('user is on login page', async function (this: CustomWorld) {
          
          this.loginPage = new LoginPage(this.page); //object
           await this.loginPage.gotoLoginPage();
         });
       
         When('user login with valid credentials', async function (this: CustomWorld) {
          
         await this.loginPage.login(user.admin.username, user.admin.password);  
         });
    
         Then('user should see dashboard', async function (this: CustomWorld) { 
           await WaitUtils.waitForUrl(this.page ,"https://qa.complete.corpay.com/dashboard");
            
         await AssertionUtils.verifyURL(this.page , "https://qa.complete.corpay.com/dashboard");

         });