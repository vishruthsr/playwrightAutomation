const{test,expect}=require('@playwright/test'); // to import test from playwright
const { TIMEOUT } = require('node:dns');
const { config } = require('node:process');

test('Playwright special locators timeout', async ({page}) =>
{

    await page.goto("https://rahulshettyacademy.com/angularpractice/"); // go to this url


    //click on checkbox
    await page.getByLabel("Check me out if you Love IceCreams!").click(); //getByLabel checks the label tag in the HTML and associates with it
    // playwright auto intelligently clicks on the checkbox assciated with this locator if we user getByLabel

    await page.getByLabel("Employed").click(); // or use await page.getByLabel("Employed").check(); it will work only on checkbox or radio button
    // for typing text into textbox , getByLabel() is not efficient

    await page.getByLabel("Gender").selectOption("Male");

    await page.getByPlaceholder("Password").fill("sample");

    await page.getByRole("button",{name:'Submit'}).click();  //playwright filters all the buttons seen on the page in 1st argument and in 2nd argument we are filtering and bu whichever has name as submit
    // name is what we see on the button UI

    await page.getByText("Success! The Form has been submitted successfully!.").click(); //whatever text is visible on the UI , control will go over there

    await expect (page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible(); 
    //assertion to check if text is visible
    //await expect (page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible({TIMEOUT:10000});
    // in playwright , all expect assertions default wait time in 5000 ms aka 5 seconds
    // step level overriding timeout : here we are specifically saying assertion to increase tieout and wait 10 seconds 

    await page.getByRole("link",{name:"Shop"}).click(); // click on shop link

    await expect (page.locator("my-4").first()).toHaveText("Shop") //toHaveText uses regular expressions . Even it subtext matches , it will return true

    await page.locator("app-card").filter({hasText:"Nokia Edge"}).getByRole("button").click();  // app-card returns 4 items , from that we are putting filter function for nokia , and for that locator a button and click

})


//40 seconds - test timeout error . Defined in config.js file 
test('Playwright test level timeout', async ({page}) =>
{

    test.setTimeout(60000); //setting timeut for this particular test manually .Overall test must complete in 60 seconds
    const slowExpect = expect.configure({timeout : 9000});// test level timeout defining here . If we want to use this timeout now , dont use 'expect' variable for assertions , use 'slowExpect' instead

    await page.goto("https://rahulshettyacademy.com/angularpractice/"); // go to this url


    //click on checkbox
    await page.getByLabel("Check me out if you Love IceCreams!").click(); //getByLabel checks the label tag in the HTML and associates with it
    // playwright auto intelligently clicks on the checkbox assciated with this locator if we user getByLabel

    await page.getByLabel("Employed").click(); // or use await page.getByLabel("Employed").check(); it will work only on checkbox or radio button
    // for typing text into textbox , getByLabel() is not efficient

    await page.getByLabel("Gender").selectOption("Male");

    await page.getByPlaceholder("Password").fill("sample");

    await page.getByRole("button",{name:'Submit'}).click();  //playwright filters all the buttons seen on the page in 1st argument and in 2nd argument we are filtering and bu whichever has name as submit
    // name is what we see on the button UI

    await page.getByText("Success! The Form has been submitted successfully!.").click(); //whatever text is visible on the UI , control will go over there

     
    //assertion to check if text is visible
    await slowExpect (page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible({TIMEOUT:10000});
    // in playwright , all expect assertions default wait time in 5000 ms aka 5 seconds
    // step level overriding timeout : here we are specifically saying assertion to increase tieout and wait 10 seconds 

    await page.getByRole("link",{name:"Shop"}).click({timeout:15000}); // click on shop link and giving 15s step level timeout

    await slowExpect (page.locator("my-4").first()).toHaveText("Shop") //toHaveText uses regular expressions . Even it subtext matches , it will return true

    await page.locator("app-card").filter({hasText:"Nokia Edge"}).getByRole("button").click();  // app-card returns 4 items , from that we are putting filter function for nokia , and for that locator a button and click

})