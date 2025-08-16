import { test, expect } from '@playwright/test';

test('Facility User Verification', async ({ page }) => {
    const baseURL = 'http://localhost:3000'; // Change to your actual base URL

    await page.goto(`${baseURL}/facility-owner/login`);

    // Fill email and password
    await page.fill('input[id="email"]', 'test@email.com');
    await page.fill('input[id="password"]', 'password123');

    // Click the proceed button
    await page.click('button[type="submit"]');

    // Wait for login response (Modify based on expected behavior)
    await page.waitForTimeout(2000); // Adjust as needed

    // Check for successful login (modify based on app behavior)
    await expect(page).not.toHaveURL(`${baseURL}/facility-owner/login`);
});
