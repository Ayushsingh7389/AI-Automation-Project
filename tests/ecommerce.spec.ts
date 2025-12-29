import { test, expect } from '@playwright/test';

test('AI-Powered E-commerce Flow', async ({ page }) => {
  // 1. Open the site
  await page.goto('https://www.saucedemo.com/');

  // 2. Login using clear locators
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.click('#login-button');

  // 3. Add the specific backpack to the cart
  // We use the unique data-test ID provided by the developers for this specific product
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  // 4. Verify the cart badge shows "1"
  const cartBadge = page.locator('.shopping_cart_badge');
  await expect(cartBadge).toHaveText('1');
  
  // 5. Click the cart to verify we are there
  await page.locator('.shopping_cart_link').click();
  await expect(page).toHaveURL(/cart/);
  
  console.log('Test passed successfully with unique locators!');
});