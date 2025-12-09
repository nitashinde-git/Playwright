import { test, expect } from '@playwright/test';

//const {test, expect}=require('@playwright/test')
test('get started link', async ({ page }) => {
await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
const logo=await page.getByAltText('company-branding');
await expect(logo).toBeVisible();
await page.getByPlaceholder('Username').fill('Admin');
await page.waitForTimeout(2000);
await page.getByPlaceholder('Password').fill('admin123');
await page.waitForTimeout(2000);
await page.getByRole('button',{ type:'submit'}).click();
const username=await page.locator('//p[@class="oxd-userdropdown-name"]').textContent();
await expect(await page.getByText(username)).toBeVisible();
});