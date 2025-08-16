import { test, expect } from '@playwright/test';

test('Login Verification - OTP Submission', async ({ page }) => {
    const baseURL = 'http://localhost:3000';

    // 1. Navigate to the login verification page
    await page.goto(`${baseURL}/facility-owner/login-verification`);

    // 2. Click the entire div to check the checkbox
    const checkBoxContainer = page.locator('div.rounded-xl.border-primary-500'); // Adjust selector if needed
    await checkBoxContainer.click();

    // Ensure the checkbox state changes
    const checkBox = page.locator('input[type="checkbox"]');
    await expect(checkBox).toBeChecked();

    // 3. Click "Send Code" button to trigger OTP input
    const sendCodeButton = page.locator('button:has-text("Send Code")');
    await sendCodeButton.click();

    // 4. Wait for OTP input field to appear dynamically
    await page.waitForFunction(
        () => {
            return document.querySelector('#otp-form input') !== null;
        },
        { timeout: 2000 },
    );

    // 5. Locate all OTP input fields
    const otpInputs = await page.locator('#otp-form input').all();

    // Ensure there are exactly 5 input fields
    await expect(otpInputs).toHaveLength(5);

    // Enter OTP one digit at a time
    const otpCode = '12345';
    for (let i = 0; i < otpCode.length; i++) {
        await otpInputs[i].fill(otpCode[i]);
    }

    // 6. Click the "Proceed" button
    const proceedButton = page.locator('button[type="submit"]');
    await proceedButton.click();

    // 7. Verify success message or error
    await expect(
        page.locator('text=OTP verification failed!'),
    ).not.toBeVisible();
    await expect(page).not.toHaveURL(
        `${baseURL}/facility-owner/login-verification`,
    ); // Should navigate on success
});
