const{test,expect}= require('@playwright/test')

test("Pop Up Validation ", async ({page})=>{
await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

//await page.goto("http://google.com");
//await page.goBack();// for going back 
//await page.goForward();//for going forward

await expect(page.locator("#displayed-text")).toBeVisible();
await page.locator("#hide-textbox").click();
await expect(page.locator("#displayed-text")).toBeHidden();
//await page.pause();
page.on('dialog',dialog=>dialog.accept());
await page.locator("#confirmbtn").click();
await page.locator("#mousehover").hover();

const framesPage= page.frameLocator("#courses-iframe");

await framesPage.locator("li a[href*='lifetime-access']:visible").click();
const textcheck=await framesPage.locator(".text h2").textContent();
console.log(textcheck.split(" ")[1]);


});