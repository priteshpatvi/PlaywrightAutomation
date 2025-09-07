const {test, expect} = require('@playwright/test');

test('@WC Client App Login', async ({page})=>{

await page.goto("https://rahulshettyacademy.com/client");
await page.locator("#userEmail").fill("anshika@gmail.com");
await page.locator("#userPassword").fill("Iamking@000");
await page.locator("[value='Login']").click();
//await page.waitForLoadState('networkidle'); sometimes its flicky so alternate is below its for sometimes all product not load properly so it wait till load by network checking
await page.locator(".card-body b").first().waitFor();
const titles= await page.locator(".card-body b").allTextContents();
console.log(titles);

});

test('UI Control', async ({page})=>{

await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
const userName= page.locator('#username');
const signIn= page.locator("#signInBtn");
const dropdown = page.locator("select.form-control");
await dropdown.selectOption("consult");
await page.locator(".radiotextsty").last().click();
await page.locator("#okayBtn").click();

//to visually see how it works and pause there 
//await page.pause();

console.log(await page.locator(".radiotextsty").last().isChecked());
await expect(page.locator(".radiotextsty").last()).toBeChecked();
await page.locator("#terms").click();
await expect(page.locator("#terms")).toBeChecked();
await page.locator("#terms").uncheck();
expect(await page.locator("#terms").isChecked()).toBeFalsy();


});


test('@Child windows hadl', async ({browser})=>
 {
    const context = await browser.newContext();
    const page =  await context.newPage();
    const userName = page.locator('#username');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents-request']");
 
    const [newPage]=await Promise.all(
   [
      context.waitForEvent('page'),//listen for any new page pending,rejected,fulfilled
      documentLink.click(),
   
   ])//new page is opened
   
 
   const  text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@")
    const domain =  arrayText[1].split(" ")[0]
    //console.log(domain);
    await page.locator("#username").fill(domain);
    console.log(await page.locator("#username").valueInput());
 
 });

