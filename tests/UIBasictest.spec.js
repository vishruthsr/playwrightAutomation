const {test, expect}=require('@playwright/test'); // to import test from playwright


test('Browser context playwright Test', async ({browser}) => 
//{browser} in curly braces to recognise it as a playwright fixture
// outer structure of testcase it has 2 arguments 1.testcase and function to write code of testcase
// defining function as async because we are using await inside it
{
    
    const context =await browser.newContext(); 
    // to create new browser context . This will not carry cookies from existing browsers
    // storing new browser in variable called context 
    const page=await context.newPage(); // to create new page in the browser context and store it in paga variable
    const userName=page.locator('#username'); // to locate the username input field and store it in userName variable
    const signIn=page.locator('#signInBtn'); // to locate the sign in button and store it in signInBtn variable
    const cardTitles=page.locator('.card-body a'); // to locate the card titles and store it in cardTitles variable
    const dropdown =page.locator("select.form-control"); // storing dropdown locator in a variable called dropdown 
    const documentLink=page.locator(".blinkingText").first();
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/'); 
    // to navigate to this website

    await userName.fill("rahulshetty"); // type keyword is not used anymore , instead we use fill keyword to type in the input field
    // fill keyword means it will erase the existing text in the input field and type the new text in it
     
    // if id is there we can use #id to locate the element
    await page.locator('[type="password"]').fill("Learning@830$3mK2"); // to fill in the password field
    // we can also use [attribute="value"] to locate the element by its attribute
    await signIn.click(); // to click on the sign in button

    // to fetch the text of the error message and print it in the console
    console.log(await page.locator('[style*="block"]').textContent()); // to fetch the text of the error message . Console .log is used to print the text in the console
    // playwright will automatically wait for the element to be visible before fetching the text 
    await expect(page.locator('[style*="block"]')).toContainText('Incorrect'); // assertion to check if the error message cntains the text 'Incorrect' or not. toContainText is a playwright function to check if the element contains the text or not
    await userName.fill(""); // to clear the username field
    await userName.fill("rahulshettyacademy"); // to fill the username field with correct username
    
    await dropdown.selectOption("consult"); //selection "consult" option from dropdown
    //await page.pause(); //execution will pause here and plywright inspector will open here 

    await page.locator(".radiotextsty").last().click(); // here radio button locator is returning 2 elements ,so use nth(1) t select 2nd element or .last() to select last element

    await page.locator("#okayBtn").click(); // clic on okay button pop-up
    
    console.log(await page.locator(".radiotextsty").last().isChecked()); // to print true or false in console if checkbox is clicked or not

    await expect(page.locator(".radiotextsty").last()).toBeChecked(); //assertion for whether required checkbox is clicked or not 

    await page.locator("#terms").click();// to click terms and conditions checkbox

    await expect(page.locator("#terms")).toBeChecked(); // assertion for checkbox to be checked

    
    //await page.locator("#terms").uncheck(); // to uncheck the checkbox 

    //expect (await page.locator("#terms").isChecked()).toBeFalsy(); // assertion for checkbox to be unckecked. toBeTruthy() is assertion for it to be checked
    //await page.pause();
    await expect(documentLink).toHaveAttribute("class","blinkingText");

    await signIn.click(); // to click on the sign in button again

    console.log(await cardTitles.first().textContent()); // to fetch the text of the first link in the card body and print it in the console
    // you can use this method to fetch the text of the second link in the card body and print it in the console
    console.log(await cardTitles.nth(1).textContent()); // to fetch the text of the first link in the card body and print it in the console
    //nth(0) is used to fetch the first element and nth(1) is used to fetch the second element
    const allTitles= await cardTitles.allTextContents(); // to fetch the text of all the links in the card body and print it in the console
    console.log(allTitles); // to print the text of all the links in the card body in the console

}); 

//same test case as above but without creating new browser context and page.
test('Page Playwright test', async ({page}) => 
    //only means while executing the test cases only this testcase will be executed and rest of the testcases will be ignored
//{browser} in curly braces to recognise it as a playwright fixture
// outer structure of testcase it has 2 arguments 1.testcase and function to write code of testcase
// defining function as async because we are using await inside it
{
    
    await page.goto('https://google.com'); 
    // to navigate to this website

    // get the tite and put assertion to check if the title is correct or not
    console.log(await page.title())
    //page .title() is a playwright function to get the title of the page
    // await is used because it is an async function and we need to wait for the title to be fetched before printing it
    // console.log is used to print the title in the console
    await expect(page).toHaveTitle('Google');
    // expect is an inbuillt assertion function in playwright
    // toHaveTitle is a playwright function to check if the title is correct or not
    

    
});

test('Child windows test',async({browser}) =>
{   
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink=page.locator(".blinkingText").first(); // document link locator


    // INTERVIEW QUESTION
    const [newPage] = await Promise.all(
    [

        // when dependancy is there for 2 steps that might go parallely or asynchronously , that time we must use promise
        context.waitForEvent('page'), // listen whether new page is opened 
        documentLink.click(),// click on document link



    ] ) //new page is opened
    // if any step inside promise is rejected , then script will fail
    //expectation of the aray[] is that it must return fulfiled promise  


    // now in the new page grab the text and print it 
    const newPageText = await newPage.locator(".im-para.red").textContent();
    console.log(newPageText);

    const arrayText = newPageText.split("@") //splitting the text from the @ sybmol onwards.Left side some text , right side some text
    const domain = arrayText[1].split(" ")[0] 
    //arrayText[1] means right side of the split .In this case it is "rahulshettyacademy.com with below template to receive response"
    // arrayText[1].split(" ")[0]  means LHS will be rahulshettyacademy.com
    console.log(domain);
     

    //now use this domain name in first page as username 
    

    // first switch back to parent page from child page.To do that dont use newPage ,use page
    await page.locator('#username').fill(domain);
    //await page.pause(); //to pause and see what got typed in username locator
    console.log(await page.locator("#username").inputValue()); // here we must not use textContent() , we must use inputValue()
    


    
}

);