const {test, expect} = require('@playwright/test');

test('ECommerce Site E2E Project', async ({page})=>{

const productName='iphone 13 pro';
const products=page.locator(".card-body");
const email="anshika@gmail.com";

await page.goto("https://rahulshettyacademy.com/client");
await page.locator("#userEmail").fill(email);
await page.locator("#userPassword").fill("Iamking@000");
await page.locator("[value='Login']").click();

//await page.waitForLoadState('networkidle'); sometimes its flicky so alternate is below its for sometimes all product not load properly so it wait till load by network checking
await page.waitForLoadState('networkidle');
await page.locator(".card-body b").first().waitFor();
const titles= await page.locator(".card-body b").allTextContents();
console.log(titles);
const count = await products.count();
for(let i=0 ;i<count;++i){
   if(await products.nth(i).locator("b").textContent()===productName){ //here we are searching on that small block only not in page it reduce time and efforts
      await products.nth(i).locator("text= Add To Cart").click();
      break;

   }
}

await page.locator("[routerlink*='cart']").click();
await page.locator("div li").first().waitFor();
const bool= await page.locator("h3:has-text('iphone 13 pro')").isVisible();//this is new locator with tag name and text h3:has-text('tetx')
expect(bool).toBeTruthy();

await page.locator("text=Checkout").click();
await page.locator("[placeholder*='Country']").pressSequentially("ind", { delay: 150 }); //instead of type we are using pressSequentially bcoz if we type one by one then only that dropwon appears and type is deprecated.

const dropdown= page.locator(".ta-results");
await dropdown.waitFor();
const optionsCount= await dropdown.locator("button").count();
for(let i=0;i<optionsCount;i++){
   const text= await dropdown.locator("button").nth(i).textContent();
   if(text===" India"){
      await dropdown.locator("button").nth(i).click();
      break;
   }
}

await expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
await page.locator(".action__submit").click();
//await page.pause();

await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
const orderId=await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
console.log(orderId);
await page.locator("button[routerlink*='myorder']").click();
await page.locator("tbody").waitFor();
const rows = await page.locator("tbody tr");

for(let i=0;i<await rows.count();++i){
   const rowOrderId= await rows.nth(i).locator("th").textContent();
   if(orderId.includes(rowOrderId)){

      await rows.nth(i).locator("button").first().click();
      break;

   }
}
const orderDetails= await page.locator(".col-text").textContent();
expect(orderId.includes(orderDetails)).toBeTruthy();


});

