//Test Scenario 1

import { test, expect } from '@playwright/test';

test('Simple Form Demo test', async ({ page }) => {
  // 1. Open Lambda Test's Selenium Playground
  await page.goto('https://www.lambdatest.com/selenium-playground');

  // 2. Click "Simple Form Demo"
  await page.locator('a[href*="simple-form-demo"]').click();

  // 3. Validate that the URL contains "simple-form-demo"
  await expect(page).toHaveURL(/simple-form-demo/);

  // 4. Create a variable for a string value
  const message = 'Welcome to LambdaTest';

  // 5. Use this variable to enter values in the "Enter Message" text box
  await page.fill('input[id="user-message"]', message);

  // 6. Click "Get Checked Value"
  await page.getByRole('button', { name: 'Get Checked Value' }).click();

  // 7. Validate whether the same text message is displayed in the right-hand panel
  const displayedMessage = page.locator('#message');
  await expect(displayedMessage).toHaveText(message);
});
