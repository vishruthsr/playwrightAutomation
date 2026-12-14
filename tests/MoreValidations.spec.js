const {test,expect} = require('@playwright/test');
const { text } = require('node:stream/consumers');

test("Popup validations",async({page})=>
{
await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
// await page.goto('http://google.com');
// await page.goBack(); // from google.cpm , it will go back to rahl shetty academy.com (browser back button functionality)
//await page.goForward(); // go forward functionality of web browser
await expect(page.locator("#displayed-text")).toBeVisible();// to know whether element is visible or not 
await page.locator("#hide-textbox").click();
await expect(page.locator("#displayed-text")).toBeHidden(); // to know whether the elemnt is hidden
page.on("dialog",dialog => dialog.accept()); // to click on ok button of java pop-up 
//page.on("dialog",dialog => dialog.dismiss());// to click on cancel button of java pop-up 
await page.locator("#confirmbtn").click(); // from here , when java pop-up apears , control will go to page.on function and accept the java pop-up

await page.locator("#mousehover").hover(); // to hover mouse on this element

const framesPage = page.frameLocator("#courses-iframe");// to switch to the frame and store it in framesPage variable
// to access elements in frame user framesPage.locator not page.locator


//li a[href*='lifetime-access'] gives visible and hidden elements which have this locator , so use :visible to get only visible elements
await framesPage.locator("li a[href*='lifetime-access']:visible").click();

const textCheck = await framesPage.locator(".text h2").textContent();
// textCheck will store 'Join 13,522 Happy Subscibers!' , but we only need to check if 13,522 is visible or not , so we are using split concept
console.log(textCheck.split(" ")[1]); // after splitting the sentence into array space wise , in 1st index 13,522 is stored


}

)

test("Screen shot and visual comparison",async({page})=>
{
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    // await page.goto('http://google.com');
    // await page.goBack(); // from google.cpm , it will go back to rahl shetty academy.com (browser back button functionality)
    //await page.goForward(); // go forward functionality of web browser
    await expect(page.locator("#displayed-text")).toBeVisible();// to know whether element is visible or not 
    await page.locator("#displayed-text").screenshot({path:'partialScreenshot.png'}) ; // screenshot of particular locator
    await page.locator("#hide-textbox").click();
    await page.screenshot({path : 'screenshot.png'}); //give path to store screenshot  , screenshot.png will be stored insode project folder
    await expect(page.locator("#displayed-text")).toBeHidden(); // to know whether the elemnt is hidden


})

test.only('visual',async({page})=>
{
    await page.goto('https://www.google.com/');
    expect (await page.screenshot()).toMatchSnapshot('landing.png'); //landing.png is the existing screenshot 
    // if landing.png file is not there , playwright will take the image , store it and the test will fail .Next time when the test is run , the assertion will work
})