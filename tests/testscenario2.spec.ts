//Test Scenario 2

import { test, expect } from '@playwright/test';

test('Drag "Default value 15" slider to exact 95', async ({ page }) => {
    await page.goto('https://www.lambdatest.com/selenium-playground');
    await page.click('a[href*="drag-drop-range-sliders"]');

    // Locate slider input and handle
    const slider = page.locator('//input[@type="range" and @value="15"]');
    const sliderBox = await slider.boundingBox();
    if (!sliderBox) throw new Error('Slider not found');

    const centerY = sliderBox.y + sliderBox.height / 2;

    // Keep moving mouse gradually until displayed value is 95
    let displayedValue = await page.locator('#rangeSuccess').textContent();
    let currentX = sliderBox.x + (15 / 100) * sliderBox.width; // initial value 15
    const step = 2; // small increment per move

    await page.mouse.move(currentX, centerY);
    await page.mouse.down();

    while (displayedValue !== '95') {
        currentX += step;
        await page.mouse.move(currentX, centerY);
        displayedValue = (await page.locator('#rangeSuccess').textContent())?.trim() || '';
        if (currentX > sliderBox.x + sliderBox.width) break; // safety check
    }

    await page.mouse.up();

    // Validate displayed value
    await expect(page.locator('#rangeSuccess')).toHaveText('95');
});