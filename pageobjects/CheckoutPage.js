const { expect } = require('@playwright/test');


class CheckoutPage{
    constructor(page)
    {
        this.page=page;
        this.cardNumber=page.locator("input[value='4542 9931 9292 2293']");
        this.dateDropdown=page.locator("select[class='input ddl']").first();
        this.monthDropdown=page.locator("select[class='input ddl']").last();
        this.cvvNumber=page.locator(".field input[type='text']").nth(1);
        this.nameOnCard=page.locator(".field:has-text('Name on Card') input");
        this.couponCode=page.locator("input[name='coupon']");
        this.applyCoupon=page.locator("button[type='submit']")
        this.couponCodeMessage=page.locator("p:has-text('* Coupon Applied')");
        this.selectCountryDropdown=page.locator("[placeholder='Select Country']");
        this.countryList=page.locator(".ta-results");
        this.autoFetchedUsername=page.locator(".user__name [type='text']").first();
        this.placeOrderButton=page.locator(".action__submit");
    }



    async fillCardCouponDetails(couponCodeNumber)
    {
        await this.cardNumber.fill("4321567809876543"); //enter card number

        await this.dateDropdown.selectOption("10"); //select date from dropdown

        await this.monthDropdown.selectOption("15"); // select month from dropdown

        await this.cvvNumber.pressSequentially("123"); //enter CVV

        await this.nameOnCard.fill("testing"); //enter name on card

        

        await this.couponCode.fill(couponCodeNumber); //enter coupon code

        await this.applyCoupon.click(); //click on apply coupon

        await expect(this.couponCodeMessage).toBeVisible(); // assertion to check whether coupon code is successfully applied
    

    }

    async selectCountry(username)
    {
        // handling auto suggestive dropdown for countries list
        
            await this.selectCountryDropdown.pressSequentially("ind"); // here we cant use fill() or type() because the letters i , n , d must be types sequentially to get auto suggestive drodowns.
            // fill () and type() directly pastes the "ind" text into the box and suggestions wont appear
        
            await this.countryList.waitFor(); // wait until the auto suggested dropdowns appear
            // here do locator chaining concept to find the desired country from countries list
            const countriesCount = await this.countryList.locator("button").count(); // counting the number of dropdowns that appear and store it in countriesCount variable
            for(let i=0;i<countriesCount;i++)//for loop to iterate through auto suggestive dropdowns that appear
            {
                const countryName = await this.countryList.locator("button").nth(i).textContent(); 
                if(countryName==" India")
                {
                    await this.countryList.locator("button").nth(i).click(); // clicking India from dropdown
                    break;
                }
                    
            }
        
            expect(await this.autoFetchedUsername ).toHaveText(username) // assertion to check whether greyed out emailid/username is isible with ur login email id 

    }

    async placeOrder()
    {
        await this.placeOrderButton.click(); // click on place order button
    }
}

module.exports = {CheckoutPage};
