import { test, expect } from '@playwright/test';
const baseURL = 'http://localhost:3000';

test.describe('Registration Form', () => {
    test('should fill the form and submit successfully', async ({ page }) => {
        // Navigate to the registration page
        await page.goto(`${baseURL}/facility-owner/register`);
        // Fill in organization details
        await page.fill('#organizationName', 'Test Organization');
        await page.fill('#headOffice', 'New York');
        await page.fill('#address', '123 Test Street');
        await page.locator('#organizationName').blur(); // Trigger blur event

        // Fill in Point of Contact Person Details
        await page.fill('#name', 'John Doe');
        await page.fill('#designation', 'CEO');
        await page.fill('#phoneNumber', '+254777777777');
        await page.fill('#emailAddress', 'john@example.com');
        await page.locator('#name').blur(); // Trigger blur event

        // Fill in Facility Admin Details
        await page.fill('#adminName', 'Jane Doe');
        await page.fill('#adminDesignation', 'Admin');
        await page.fill('#adminPhoneNumber', '+254777777777');
        await page.fill('#adminEmailAddress', 'jane@example.com');
        await page.locator('#adminName').blur(); // Trigger blur event

        // Check the password link checkbox
        await page.click('[aria-label="Select row"]:nth-of-type(1)');

        // Check the email confirmation checkbox
        //await page.click('[aria-label="Select row"]:nth-of-type(2)');

        // Ensure the submit button is visible before clicking it
        await page.waitForSelector('button[type="submit"]', {
            state: 'visible',
        });
        // Press the submit button
        await page.locator('button[type="submit"]').press('Enter');

        // Expect the user to be redirected to the success page
        await page.waitForURL(
            `${baseURL}/facility-owner/registration-complete`,
        ); // Update with the actual success route

        // Optional: Check for a success message
        await expect(
            page.locator('text=Registration Successful'),
        ).toBeVisible();
    });

    test('should show validation errors when required fields are empty', async ({
        page,
    }) => {
        await page.goto(`${baseURL}/facility-owner/register`);

        // Click the submit button without filling in any details
        await page.click('button[type="submit"]');

        // Add a short delay before checking validation errors
        await page.waitForTimeout(1000);

        // Expect validation errors
        await expect(
            page.getByText('Organization name cannot be empty'),
        ).toBeVisible();
        await expect(page.getByText('Name must be a string')).toBeVisible();
    });
});
