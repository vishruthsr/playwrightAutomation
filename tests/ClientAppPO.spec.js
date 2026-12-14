const {test, expect}=require('@playwright/test'); // to import test from playwright

const {POmanager}=require('../pageobjects/POmanager');


test('Client app login', async ({page}) => //directly using page instead of creating new browser context and page
//{page} in curly braces to recognise it as a playwright fixture
// outer structure of testcase it has 2 arguments 1.testcase and function to write code of testcase
// defining function as async because we are using await inside it
{
    
    const poManager =new POmanager(page);
    const username = "testing6769@mail.com";
    const password = "Testing@123";
    const productName= 'ZARA COAT 3'; // since we want to add this item to cart 
    const couponCodeNumber  ="rahulshettyacademy";
    
    
    const loginPage=poManager.getLoginPage();
    //whenever calling methods from a class , use await keyword

    await loginPage.goTO(); // caling the goto method in the LoginPage class
    await loginPage.validLogin(username,password); // calling the validLogin method in the LoginPage class and pasing our pwn username and password
    
    const dashboardPage=poManager.getDashboardPage();

    await dashboardPage.searchProductAddCart(productName); // calling the searchProductAddCart method
    await dashboardPage.navigateToCart(); // calling the navigateToCart method
    
     // after clicking cartButton , it may take few milliseconds for application to go to Cart page so we cant directly use same ZARA COAT 3 locator as before
    // in cart page we must explicitly tell to find Zara Coat 3 with different tag name 

    
    const cartPage=poManager.getCartPage();
    await cartPage.checkItemsCheckout();
     

    //entering card details

    const checkoutPage=poManager.getCheckoutPage();

    await checkoutPage.fillCardCouponDetails(couponCodeNumber);
    await checkoutPage.selectCountry(username);
    await checkoutPage.placeOrder();
    
/////////////////////order confirmation page//////////////////////
    
    const orderConfirmationPage=poManager.getOrderConfirmationPage();

    const orderId = await orderConfirmationPage.getOrderId();
    await orderConfirmationPage.gotoOrdersTab();
    

//////////////////// my orders page///////////////////////

    const myOrdersPage=poManager.getMyOrdersPage();

    await myOrdersPage.navigateToRow(orderId);

///////////////////// view order page//////////////////////////////
    
    const viewOrderPage=poManager.getViewOrderPage();
    await viewOrderPage.orderIdCheck(orderId);
});