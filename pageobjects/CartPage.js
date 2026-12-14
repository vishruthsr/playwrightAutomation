class CartPage{

    constructor(page)
    {
        this.items = page.locator("div li").first();
        this.ourItem = page.locator("h3:has-text('ZARA COAT 3')");
        this.checkoutButton = page.locator("text=checkout");

    }

    async checkItemsCheckout()
    {
        // in cart page , again it takes few miliseconds for items to be visible , so putting a condition for that
        await this.items.waitFor(); // wait for items to appear in cart page , if it does not appear , test will fail .waitFor() works only with 1 element  , not with multiple elements
        const bool = await this.ourItem.isVisible(); // it wil find given text only for elements which have h3 tag
        // isVisible() returns true or false if element is visible in the page or not 
        //expect(bool).toBeTruthy(); // assertion to check whether previous step returns true 

    await this.checkoutButton.click(); // to click checkout button
    }
}

module.exports={CartPage};