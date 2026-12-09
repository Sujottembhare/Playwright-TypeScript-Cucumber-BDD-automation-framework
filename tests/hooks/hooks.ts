import dotenv from 'dotenv';
dotenv.config();
import { setDefaultTimeout } from "@cucumber/cucumber";
setDefaultTimeout(9000);

import {Before ,After ,Status } from '@cucumber/cucumber';
import { CustomWorld } from '../world/custom.world';
import { getBrowserType } from '../../src/config/browser.config';
import { env } from '../../src/config/env.config';

Before(async function(this : CustomWorld) { 
  const browserType = getBrowserType();

this.browser = await browserType.launch({ headless: env.headless });  
this.context = await this.browser.newContext({
  storageState: 'storageState.json'
}); 

await this.context.tracing.start({
  screenshots: true,
  snapshots : true
});

this.page = await this.context.newPage();
});

After(async function(this : CustomWorld , scenario)   //scenario used here is automatically injected by cucumber and it contains the details of the scenario that just ran, including its result (pass/fail) 
{
    if (scenario.result?.status === Status.FAILED){
     const screenshot = await this.page.screenshot({fullPage: true});
       await this.attach(screenshot, 'image/png');   // attach is a function provided by cucumber that allows us to attach files (like screenshots) to the test report. Here, we are attaching the screenshot we just took, and specifying that it's a PNG image. This way, when we look at the test report, we can see the screenshot of the page at the moment the test failed, which can help us understand what went wrong.
    }

    await this.context.tracing.stop({ path: `traces/${Date.now()}-trace.zip`});
    await this.page?.close();  //? is used here to ensure that if the page was not initialized for some reason (like if the browser failed to launch), we won't get an error when trying to close it. The same goes for the context and browser closing below. This is a safety measure to prevent our cleanup code from throwing errors if something went wrong during setup.
    await this.context?.close();
    await this.browser?.close();
});

