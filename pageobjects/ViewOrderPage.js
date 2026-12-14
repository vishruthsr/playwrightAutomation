const { expect } = require('@playwright/test');
class ViewOrderPage
{
    constructor(page)
    {
        this.page=page;
        this.summaryPageOrderId= page.locator(".col-text.-main");
        //test
    
    }

    async orderIdCheck(orderId)
    { 
        const summaryOrderId = await this.summaryPageOrderId.textContent();//summary page order id store it in summaryOrderId
        expect (orderId.includes(summaryOrderId)).toBeTruthy(); //assertion to check if summaryOrderId is same as orderId
        //await page.pause();
    }
}
module.exports={ViewOrderPage};