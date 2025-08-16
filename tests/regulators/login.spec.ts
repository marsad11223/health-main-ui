import { test, expect } from '@playwright/test';

test('Regulators User Verification', async ({ page }) => {
    const baseURL = 'http://localhost:3000'; // Change to your actual base URL

    await page.goto(`${baseURL}/regulators/login`);

    // Fill email and password
    await page.fill('input[id="email"]', 'test@email.com');

    // Locate all OTP input fields
    const otpInputs = await page.locator('#otp-code input').all();
    // Ensure there are exactly 4 input fields
    await expect(otpInputs).toHaveLength(4);
    // Enter OTP one digit at a time
    const otpCode = '1234';
    for (let i = 0; i < otpCode.length; i++) {
        await otpInputs[i].fill(otpCode[i]);
    }

    // Click the proceed button
    await page.click('button[type="submit"]');

    // Wait for login response (Modify based on expected behavior)
    await page.waitForTimeout(2000); // Adjust as needed

    // Check for successful login (modify based on app behavior)
    await expect(page).not.toHaveURL(`${baseURL}/regulators/login`);
});
