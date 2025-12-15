//Test Scenario 3

import { test, expect } from '@playwright/test';

test('Scenario 3 – Input Form Submit', async ({ page }) => {
  await page.goto('https://www.lambdatest.com/selenium-playground');
  
  // Click Input Form Submit link
  await page.getByRole('link', { name: 'Input Form Submit' }).click();

  // Click Submit without filling any data
  const submitButton = page.locator('#seleniumform button[type="submit"]');
  await submitButton.click();

  // Check HTML5 validation for each required field
  const nameValid = await page.locator('#name').evaluate((el: HTMLInputElement) => el.checkValidity());
  // Expect them to be invalid because they are empty
  expect(nameValid).toBe(false);

  // Fill all required fields
  await page.fill('#name', 'John Doe');
  await page.fill('#inputEmail4', 'john@example.com');
  await page.fill('#inputPassword4', 'Password123');
  await page.fill('#company', 'Demo Company');
  await page.fill('#websitename', 'www.example.com');

  // Select Country
  await page.locator('select[name="country"]').selectOption({ label: 'United States' });

  // Fill remaining fields
  await page.fill('#inputCity', 'New York');
  await page.fill('#inputAddress1', '123 Main Street');
  await page.fill('#inputAddress2', 'Suite 100');
  await page.fill('#inputState', 'NY');
  await page.fill('#inputZip', '10001');

  // Submit the form
  await submitButton.click();

  // Validate success message
  await expect(page.locator('text=Thanks for contacting us, we will get back to you shortly.')).toBeVisible();
});
