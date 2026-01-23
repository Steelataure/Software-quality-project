import { Before, After, setDefaultTimeout } from '@cucumber/cucumber';
import { ICustomWorld } from './custom-world';
import { chromium } from '@playwright/test';

setDefaultTimeout(60000); // 60 seconds timeout per step

Before(async function (this: ICustomWorld) {
    this.browser = await chromium.launch({ headless: false }); // Headless false to see what's happening
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
});

After(async function (this: ICustomWorld) {
    await this.page?.close();
    await this.context?.close();
    await this.browser?.close();
});
