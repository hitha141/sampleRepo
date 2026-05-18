const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../page_objects/LoginPage');
const { ProductsPage } = require('../page_objects/ProductsPage');
const { CartPage } = require('../page_objects/CartPage');
const { InfoPage } = require('../page_objects/InfoPage');
const {CheckOutOverviewPage} = require('../page_objects/CheckOutOverviewPage');

test('E2ETest', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    const uName="standard_user";
    const pWord="secret_sauce";

    const loginPageObj = new LoginPage(page);

    await loginPageObj.navigateToApplication();

    const title = await page.title();
    console.log(title);

    await expect(page).toHaveTitle("Swag Labs");

    await loginPageObj.loginWithCredentials(uName,pWord);

    const productsPageObj = new ProductsPage(page);
    const products = [
        'sauce-labs-backpack',
        'sauce-labs-bike-light',
        'sauce-labs-bolt-t-shirt'
    ];

    for (const product of products) {
        await productsPageObj.addProductToCart(product);
    }

    const productsToBeRemoved = [
        'sauce-labs-bike-light'
    ];

    for (const product1 of productsToBeRemoved) {
        await productsPageObj.removeProductFromCart(product1);
    }

    await page.locator("a[data-test='shopping-cart-link']").click();
    await page.pause();

    const cartPageObj = new CartPage(page);
    const cartProducts = await cartPageObj.retrieveCartProducts();

    console.log(cartProducts);
    await cartPageObj.checkOut();
    
    const fname = 'Arjun';
    const lname = 'Gopi';
    const pcode = 'BKR4340'
    const infoPageObj = new InfoPage(page);
    await infoPageObj.inputInformation(fname,lname,pcode)
    await infoPageObj.continueToNextPage();

    const checkOutOverviewPageObj = new CheckOutOverviewPage(page);
    const itemsTotalPrice = await checkOutOverviewPageObj.verifyTotalPrice();
    console.log(itemsTotalPrice);
    const priceText = await page.locator("div[class='summary_subtotal_label']").textContent();

    const totalAmount = parseFloat(priceText.split("$")[1].trim());
    console.log("itemsTotalPrice:"+itemsTotalPrice+ "," +"totalAmount: "+totalAmount);
    await expect(itemsTotalPrice).toBe(totalAmount);
    
    await checkOutOverviewPageObj.finishCheckout();
    
     await page.pause();
  
}); 

