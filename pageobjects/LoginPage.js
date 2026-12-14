class LoginPage{

    constructor(page) // all locators of the login page define inside the constructor
    {
        this.page=page; // we can use 'page' everywhere insode the class now 
        this.signInButton = page.locator("[value='Login']");
        this.userName = page.locator("#userEmail");
        this.password = page.locator("#userPassword");
        
    }

    async goTO()
    {
        await this.page.goto("https://rahulshettyacademy.com/client"); // to navigate to this website
    }

    async validLogin(username,password) // to use await inside this consturctr , put async here
    {
        await this.userName.fill(username); // username must come from testcase during runtime , so pass as parameter 
        await this.password.fill(password); // password must come from testcase during runtime , so pass as parameter 
        await this.signInButton.click(); //to click on sign in button
        await this.page.waitForLoadState('networkidle'); // after login , playwright will wait until network or APi calls come to idle state
    }



}
// to make this class avavlable to all page , we have to export it 

module.exports ={LoginPage};