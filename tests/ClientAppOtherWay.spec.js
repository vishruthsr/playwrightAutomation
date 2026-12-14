const {test, expect}=require('@playwright/test'); // to import test from playwright


test('Client app login', async ({page}) => //directly using page instead of creating new browser context and page
//{page} in curly braces to recognise it as a playwright fixture
// outer structure of testcase it has 2 arguments 1.testcase and function to write code of testcase
// defining function as async because we are using await inside it
{
    
    const email = "testing6769@mail.com";
    const productName= 'ZARA COAT 3'; // since we want to add this item to cart 
    const products =page.locator(".card-body") //this parent locator contains product text , view and add to cart button . This will give products output in array
    await page.goto("https://rahulshettyacademy.com/client"); // to navigate to this website
    
    await page.getByPlaceholder("email@example.com").fill(email); // to fill in the username field
    await page.getByPlaceholder("enter your passsword").fill("Testing@123"); // to fill password

    await page.getByRole("button",{name:'login'}).click();


    await page.waitForLoadState('networkidle'); // after login , playwright will wait until network or APi calls come to idle state
    await page.locator(".card-body b").first().waitFor(); // to wait for this locator to come on the screen .waitFor() works only for single elements locator not multiple elements locator



    await page.locator(".card-body").filter({hasText:"ZARA COAT 3"}).getByRole("button",{name:" Add To Cart"}).click();
    //complete for loop of 6 steps we can avoid by using playwright special locators concept

    // const count = await products.count();// to get number of items in products locator and store it in count variable
    // console.log(count);
    // for(let i=0; i < count ; i++) // for loop to iterate every element of products
    // {
    //     const desiredProduct = await products.nth(i).locator("b").textContent(); //chaining locators .If we put .locator , playwright starts searching for the locator from products.nth(i) , not from the starting of tha page onwards;
    //     if (desiredProduct==productName) // if the locator text context == productName , write a condition to add it to cart 
    //     {
    //         await products.nth(i).locator("text= Add To Cart").click(); // writing locator based upon the text 
    //         break; //after getting the desired product , break the for loop
    //     }

    // }

    const cartButton = await page.getByRole("listitem").getByRole("button",{name:"Cart" }); 
    //only getByRole("button",{name:  Cart }) will return all buttons that have the name 'cart'in it
    //so we are putting condition to cart button which comes under parent 'listitem'

    await cartButton.click();

    // after clicking cartButton , it may take few milliseconds for application to go to Cart page so we cant directly use same ZARA COAT 3 locator as before
    // in cart page we must explicitly tell to find Zara Coat 3 with different tag name 

    // in cart page , again it takes few miliseconds for items to be visible , so putting a condition for that
    await page.locator("div li").first().waitFor(); // wait for items to appear in cart page , if it does not appear , test will fail .waitFor() works only with 1 element  , not with multiple elements

    await expect(page.getByText("ZARA COAT 3")).toBeVisible(); // assertion for ZARA COAT 3 to be visible 

    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible(); // it wil find given text only for elements which have h3 tag
    // isVisible() returns true or false if element is visible in the page or not 
    //expect(bool).toBeTruthy(); // assertion to check whether previous step returns true 

    await page.getByRole("button",{name:"Checkout"}).click(); // to click checkout button 

    //entering card details


    await page.locator("input[value='4542 9931 9292 2293']").fill("4321567809876543"); //enter card number


    await page.locator("select[class='input ddl']").first().selectOption("10"); //select date from dropdown

    await page.locator("select[class='input ddl']").last().selectOption("15"); // select month from dropdown

    await page.locator(".field input[type='text']").nth(1).pressSequentially("123"); //enter CVV

    await page.locator(".field:has-text('Name on Card') input").fill("testing"); //enter name

    const couponCode  ="rahulshettyacademy";

    await page.locator("input[name='coupon']").fill(couponCode); //enter coupon code

    await page.getByRole("button",{name:"Apply Coupon"}).click(); //click on apply coupon

    await expect(page.getByText("* Coupon Applied")).toBeVisible(); // assertion to check whether coupon code is successfully applied
    
    // handling auto suggestive dropdown for countries list

    await page.getByPlaceholder("Select Country").pressSequentially("ind"); // here we cant use fill() or type() because the letters i , n , d must be types sequentially to get auto suggestive drodowns.
    // fill () and type() directly pastes the "ind" text into the box and suggestions wont appear

    await page.getByRole("button",{name:"Ind"}).nth(1).click(); 
    // no need to write for loop


    // const countryList = page.locator(".ta-results"); // getting auto suested countries list into a variable
    // await countryList.waitFor(); // wait until the auto suggested dropdowns appear
    // // here do locator chaining concept to find the desired country from countries list
    // const countriesCount = await countryList.locator("button").count(); // counting the number of dropdowns that appear and store it in countriesCount variable
    // for(let i=0;i<countriesCount;i++)//for loop to iterate through auto suggestive dropdowns that appear
    // {
    //     const countryName = await countryList.locator("button").nth(i).textContent(); 
    //     if(countryName==" India")
    //     {
    //         await countryList.locator("button").nth(i).click(); // clicking India from dropdown
    //         break;
    //     }
            
    // }

    await expect(page.locator(".user__name [type='text']").first()).toHaveText(email) // assertion to check whether greyed out emailid is isible with ur login email id 

    await page.getByText("Place Order").click(); // click on place order button

    await expect(page.getByText(" Thankyou for the order. ")).toBeVisible(); // assertino to check thank you text is visible

    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent(); // save the order id in a variable

    console.log(orderId); // print order id in output window

    await page.locator("button[routerlink='/dashboard/myorders']").click(); // click on my orders tab

    //after clicking on orders tab , little delay is there for orders table data to be visible , which is to be handled
    // wait until tbody locator appears , the proceed

    await page.locator("tbody").waitFor(); // wait for table tody to appear . then proceed ahead

    // TABLE LOCATORS IMPORTANT INTERVIEW QUESTION
    //iterate through every row of the table to find where the order id is there and click on view buttton for that particular order id 

    // tbody locator highlights the whole table 
    // tbody tr locator highlights all the rows in the table

    const rows = await page.locator("tbody tr"); //store rows locator in rows variable

    for(let i=0 ; i< await rows.count();i++) // fr loop to iterate through all the rows 
    {   
        //tbody tr th gets order id f that row
        const rowOrderId=await rows.nth(i).locator("th").textContent();   //get order id of that particular row using locator chaining concept 
        if(orderId.includes(rowOrderId)) // orderId will have spaces and |  , so use includes() function to check if rowOrderId is inside orderId
        {
            await rows.nth(i).locator("button").first().click(); //for that particiar now , locator button and click on the first button.Here 2 buttons will come view and delete
            break;
        }
    }


    const summaryOrderId = await page.locator(".col-text.-main").textContent();//summary page order id store it in summaryOrderId
    expect (orderId.includes(summaryOrderId)).toBeTruthy(); //assertion to check if summaryOrderId is same as orderId
    //await page.pause();
});