const {test, expect} = require('@playwright/test');// here we are importing packages test and expect from playwright/test library. this is sytax of importing in javascript


test('First Playwright test', async ({browser})=>{

const context= await browser.newContext();
const page = await context.newPage();
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
console.log(await page.title());

//chrome - plugins/cookies
//test('First Playwright test', async function(){
//playwright code
//instead of using function name we can directly use ()=> like this it is called anonomous function it doesnt have any name. 

//in javascript it is asychronus like it execute all steps in one go it will not execute one step then other like that it will do at a time 
//to overcome this issue there is await option we have to put await in everyline to give life to await we have to enter async before funtion. 
//step1- open browser
//steps2- enter u/p 2 sec
//step3 - click

});

//{page} is page fixture
test('Page playwight test', async ({page})=>{
    await page.goto("https://google.com");
    console.log(await page.title());
   await expect(page).toHaveTitle("Google");


    //if you put page as argument in funtion it will take care of browser invoking by telling user need a one page in browser and need to enter given site.
});

test('Browser context Playwright test', async ({browser})=>{
    
    const context= await browser.newContext();
    const page= await context.newPage();
    const UserName= page.locator('#username');
   // const PassWord= page.locator("[type='password']");
    const SignInBtn= page.locator("#signInBtn");
    const CardTitles=  page.locator(".card-body a");
    



    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    //css
    //type is deprecated instead use fill to do like sendkey from selenium
    await UserName.fill("rahulshetty");
    await page.locator("[type='password']").fill('learning');
    await SignInBtn.click();
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText('Incorrect');
    //Type - Fill
    await UserName.fill("");
    await UserName.fill("rahulshettyacademy");
    await SignInBtn.click();
    console.log(await CardTitles.first().textContent());
    console.log(await CardTitles.nth(1).textContent());
//here allTextContents gives list so playwright dont care about list it treat or its fine to have empy list playwright thinks like that so it give empty list all product loading
//in textContent we are asking only one element so it gives not found so playwright thinks like its not found means the page not loaded properly so it check till assigned time like 30sec or 5sec

    const allTitles= await CardTitles.allTextContents();
    console.log(allTitles);
    

});