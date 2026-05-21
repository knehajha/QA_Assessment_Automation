const { test, expect } = require('@playwright/test');

const { doLogin } = require('./util');

test('Valid Username Valid Password', async ({ page }) => {

  await doLogin(page);

  await expect(page).toHaveURL(/dashboard/);
  await expect(page).toHaveTitle("WalletRecharge");

});


test('Invalid Username Valid Password', async ({ page }) => {

  await page.goto('http://localhost:8000/login');

  await page.fill('//input[@type="text"]', '1111111111');

  await page.fill('//input[@type="password"]', 'password123');

  await page.click('//button[@type="submit"]');

 await expect(page.locator('//p[text()="Invalid mobile number or password."]')).toBeVisible();
});




test('Valid Username Invalid Password', async ({ page }) => {

  await page.goto('http://localhost:8000/login');

  await page.fill('//input[@type="text"]', '9876543210');

  await page.fill('//input[@type="password"]', 'wrongpass');

  await page.click('//button[@type="submit"]');


   
  await expect(page.locator('//p[text()="Invalid mobile number or password."]')).toBeVisible();
});


test('Blank Username Blank Password', async ({ page }) => {

  await page.goto('http://localhost:8000/login');

  await page.fill('//input[@type="text"]', '');

  await page.fill('//input[@type="password"]', '');

  await page.click('//button[@type="submit"]');

  await expect(page.locator('//p[text()="The mobile field is required."]')).toBeVisible();

  await expect(page.locator('//p[text()="The password field is required."]')).toBeVisible();

});