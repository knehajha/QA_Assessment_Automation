async function doLogin(page) {

  await page.goto('http://localhost:8000/login');

  await page.fill('//input[@type="text"]', '9876543210');

  await page.fill('//input[@type="password"]', 'password123');

  await page.click('//button[@type="submit"]');
}

module.exports = { doLogin };