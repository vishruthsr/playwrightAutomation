class DashboardPage{

    constructor(page) // all locators of the dashboard page define inside the constructor . chaining locators no need to put in page object
    {
        this.page=page;
        this.products =page.locator(".card-body"); //this parent locator contains product text , view and add to cart button . This will give products output in array
        this.productsText= page.locator(".card-body b").first()
        this.cart= page.locator("[routerlink='/dashboard/cart']");// locator for Cart buton on top
        // or write locator using regular expression 
        // cartButton = await page.locator("[routerlink*='cart']");
    }

    async searchProductAddCart(productName) // to search for our desired product name and add it to the cart
    {
        
    await this.products.first().waitFor(); // to wait for this locator to come on the screen .waitFor() works only for single elements locator not multiple elements locator
    const titles = await this.productsText.allTextContents(); // to get all text contents of all card titles in the page
    console.log(titles);
    const count = await this.products.count();// to get number of items in products locator and store it in count variable
    console.log(count);
    for(let i=0; i < count ; i++) // for loop to iterate every element of products
    {
        const desiredProduct = await this.products.nth(i).locator("b").textContent(); //chaining locators .If we put .locator , playwright starts searching for the locator from products.nth(i) , not from the starting of tha page onwards;
        if (desiredProduct==productName) // if the locator text context == productName , write a condition to add it to cart 
        {
            await this.products.nth(i).locator("text= Add To Cart").click(); // writing locator based upon the text 
            break; //after getting the desired product , break the for loop
        }

    }
    }

    async navigateToCart() // to click on the cart button and navigate to cart page
    {
        await this.cart.click();
    }

    // to make this class avavlable to all page , we have to export it 

    
}
module.exports={DashboardPage};