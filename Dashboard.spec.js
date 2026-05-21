const { test, expect } = require('@playwright/test');

const { doLogin } = require('./util');

const mobileInput = page => page.locator('//form//input[@type="text"]');
const amountInput = page => page.locator('//form//input[(@type="number" or @type="text") and (contains(translate(@placeholder, "AMOUNT", "amount"), "amount") or contains(translate(@id, "AMOUNT", "amount"), "amount") or contains(translate(@name, "AMOUNT", "amount"), "amount") or contains(translate(@aria-label, "AMOUNT", "amount"), "amount"))]');
const operatorSelect = page => page.locator("//label[text()='Operator']/following-sibling::select");
const rechargeButton = page => page.locator('//button[normalize-space()="Recharge Now"]');
const balanceLabel = page => page.locator('//div[contains(text(), "Balance") or contains(text(), "Wallet") or contains(text(), "Available")]');

async function openDashboard(page) {
  await doLogin(page);
  
 page.locator('//a[text()="+ New Recharge"]').click();
  await expect(page).toHaveURL(/dashboard|recharge/);
  await page.waitForSelector('//input[@placeholder="Enter mobile number"]', { state: 'visible', timeout: 10000 });
  await page.waitForSelector('//input[@placeholder="Enter amount" or @type="number"]', { state: 'visible', timeout: 10000 });
}



test('Recharge_with_invalid_mobNumber lessthan_10_digits', async ({ page }) => {
  await openDashboard(page);

  await mobileInput(page).fill('9876');
  await amountInput(page).fill('10');
  await operatorSelect(page).selectOption({ index: 1 });
  const [response] = await Promise.all([
    page.waitForResponse(resp => resp.url().includes('/recharge') && resp.request().method() === 'POST'),
    rechargeButton(page).click(),
  ]);
  expect(response.status()).not.toBe(200);
});







test('Recharge_with_invalid_mobNumber morethan_10_digits', async ({ page }) => {
  await openDashboard(page);

  await mobileInput(page).fill('98765432101');
  await amountInput(page).fill('10');
  await operatorSelect(page).selectOption({ index: 1 });
  const [response] = await Promise.all([
    page.waitForResponse(resp => resp.url().includes('/recharge') && resp.request().method() === 'POST'),
    rechargeButton(page).click(),
  ]);
  expect(response.status()).not.toBe(200);
});

test('Recharge with valid integer amount', async ({ page }) => {
  await openDashboard(page);

  await mobileInput(page).fill('9876543210');
  await amountInput(page).fill('10');
  await operatorSelect(page).selectOption({ index: 1 });
  const [response] = await Promise.all([
    page.waitForResponse(resp => resp.url().includes('/recharge') && resp.request().method() === 'POST'),
    rechargeButton(page).click(),
  ]);

  expect(response.status()).toBe(200);
  const responseBody = await response.json();
  expect(responseBody.props).toBeDefined();
  expect(responseBody.props.flash).toBeDefined();
 
});

test('Rejects negative amount values', async ({ page }) => {
  await openDashboard(page);

  await mobileInput(page).fill('9876543210');
  await amountInput(page).fill('-100');
  await operatorSelect(page).selectOption({ index: 1 });
  await rechargeButton(page).click();
  await expect(page.locator('//p[text()="The amount field must be at least 0."]')).toBeVisible();
});
