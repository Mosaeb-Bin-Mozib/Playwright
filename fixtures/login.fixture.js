import {test as base, expect} from '@playwright/test';

import { LoginPage } from '../pages/LoginPage.js';


export const test = base.extend({

    loginPage: async ({ page }, use) => {

        // CREATE LOGIN PAGE OBJECT

        const loginPage = new LoginPage(page);

        // OPEN LOGIN PAGE

        await loginPage.open();

        // WAIT FOR PAGE TO LOAD

        await loginPage.waitForPageLoad();

        // SEND LOGIN PAGE TO TEST
        
        await use(loginPage);
    }
});


export { expect };