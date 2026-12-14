const { expect } = require('@playwright/test');
class MyOrdersPage
{
    constructor(page)
    {
        this.page=page;
        this.tableBody=page.locator("tbody");
        this.rowsLocator=page.locator("tbody tr");

    }

    async navigateToRow(orderId)
    {
        //after clicking on orders tab , little delay is there for orders table data to be visible , which is to be handled
        // wait until tbody locator appears , the proceed

        await this.tableBody.waitFor(); // wait for table tody to appear . then proceed ahead

        // TABLE LOCATORS IMPORTANT INTERVIEW QUESTION
        //iterate through every row of the table to find where the order id is there and click on view buttton for that particular order id 

        // tbody locator highlights the whole table 
        // tbody tr locator highlights all the rows in the table

        const rows = await this.rowsLocator; //store rows locator in rows variable

        for(let i=0 ; i< await rows.count();i++) // for loop to iterate through all the rows 
        {   
            //tbody tr th gets order id f that row
            const rowOrderId=await rows.nth(i).locator("th").textContent();   //get order id of that particular row using locator chaining concept 
            if(orderId.includes(rowOrderId)) // orderId will have spaces and |  , so use includes() function to check if rowOrderId is inside orderId
            {
                await rows.nth(i).locator("button").first().click(); //for that particiar now , locator button and click on the first button.Here 2 buttons will come view and delete
                break;
            }
        }
    }
    
}
module.exports={MyOrdersPage};