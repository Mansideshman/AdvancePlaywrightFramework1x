//whatever the common utilities are there,it will be present in the util element locator

//This is UtilEleemntLocators-contains all the util we can reuse directly
import {expect,Locator,Page} from '@playwright/test';
//import {logger} from './Logger';

export const DEFAULT_ACTION_TIMEOUT_MS = 15_000;

export type flex = string | Locator;

class UtilElementLocator
{
    private readonly page:Page;
    //private readonly log:Logger;

    constructor(page:Page)
    {
        this.page=page;
    }
    private  toLocator(target:flex):Locator
    {
        return typeof target === 'string' ? this.page.locator(target):target;

    }

    async click(target:flex,timeout: number= DEFAULT_ACTION_TIMEOUT_MS):Promise<void>
    {
    const loc = this.toLocator(target);
    await loc.click({timeout});

    }

     async doubleclick(target:flex,timeout: number= DEFAULT_ACTION_TIMEOUT_MS):Promise<void>
    {
    const loc = this.toLocator(target);
    await loc.dblclick({timeout});

    }

    async rightclick(target:flex,timeout: number= DEFAULT_ACTION_TIMEOUT_MS):Promise<void>
    {
    const loc = this.toLocator(target);
    await loc.click({button:'right',timeout});
    }

    async hover(target:flex,timeout: number= DEFAULT_ACTION_TIMEOUT_MS):Promise<void>
    {
    const loc = this.toLocator(target);
    await loc.hover({timeout});
    }

    async fill(target:flex,value:string,timeout: number= DEFAULT_ACTION_TIMEOUT_MS):Promise<void>
    {
    const loc = this.toLocator(target);
   // this.log.debug('fill->${loc}=${value}');
    await loc.fill(value,{timeout});
    }

    async type(target:flex,value:string,timeout: number= DEFAULT_ACTION_TIMEOUT_MS):Promise<void>
    {
    const loc = this.toLocator(target);
    await loc.pressSequentially(value,{timeout});
    }

    async clear(target:flex,value:string,timeout: number= DEFAULT_ACTION_TIMEOUT_MS):Promise<void>
    {
    const loc = this.toLocator(target);
   // this.log.debug('fill->${loc}=${value}');
    await loc.clear({timeout});
    }

     async pressSequentially(target:flex,value:string,timeout: number= DEFAULT_ACTION_TIMEOUT_MS):Promise<void>
    {
    const loc = this.toLocator(target);
    await loc.pressSequentially(value,{timeout});
    }

    async waitForPageLoad():Promise<void>
    {
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.waitForLoadState('networkidle').catch(()=>
     };

    async selectByText(target:flex,value:string):Promise<void>
    {
    const loc = this.toLocator(target);
    
    await loc.selectOption({label:text });
    }

    async selectByValue(target:flex,value:string):Promise<void>
    {
    const loc = this.toLocator(target);
    await loc.selectOption({value });
    }

    async selectByIndex(target:flex,value:string):Promise<void>
    {
    const loc = this.toLocator(target);
    await loc.selectOption({index });
    }
    }