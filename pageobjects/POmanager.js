//initialising the DashboardPage object
const {DashboardPage}=require('./DashboardPage'); // ./ means same folder ../ ens it will go one folder up

const{LoginPage}=require('./LoginPage');

const{CartPage}=require('./CartPage');

const {CheckoutPage}=require('./CheckoutPage');

const{OrderConfirmationPage}=require('./OrderConfirmationPage');

const{MyOrdersPage}=require('./MyOrdersPage');

const { ViewOrderPage } = require('./ViewOrderPage');



class POmanager {
    constructor(page) {
        this.page = page;
        this.loginPage = new LoginPage(page);
        this.dashboardPage = new DashboardPage(page);
        this.cartPage = new CartPage(page);
        this.checkoutPage = new CheckoutPage(page);
        this.orderConfirmationPage= new OrderConfirmationPage(page);
        this.myOrdersPage=new MyOrdersPage(page);
        this.viewOrderPage=new ViewOrderPage(page);
    }

    getLoginPage() {
        return this.loginPage;
    }

    getDashboardPage() {
        return this.dashboardPage;
    }
    

    getCartPage() {
        return this.cartPage;
    }

    getCheckoutPage()
    {
        return this.checkoutPage;
    }

    getOrderConfirmationPage()
    {
        return this.orderConfirmationPage;
    }

    getMyOrdersPage()
    {
        return this.myOrdersPage;
    }

    getViewOrderPage()
    {
        return this.viewOrderPage;
    }
}

module.exports = { POmanager };