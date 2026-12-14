const { expect } = require('@playwright/test');

class OrderConfirmationPage
{
    constructor(page)
    {
        this.page=page;
        this.thankYou=page.locator(".hero-primary");
        this.orderIdFull=page.locator(".em-spacer-1 .ng-star-inserted");
        this.ordersTab=page.locator("button[routerlink='/dashboard/myorders']");


    }

    async getOrderId()
    {
        await expect(this.thankYou).toHaveText(" Thankyou for the order. "); // assertino to check thank you text is visible

        const orderId = await this.orderIdFull.textContent(); // save the order id in a variable

        console.log(orderId); // print order id in output window

        return orderId;

    }

    async gotoOrdersTab()
    {
        await this.ordersTab.click(); // click on my orders tab
    }
}
module.exports={OrderConfirmationPage};