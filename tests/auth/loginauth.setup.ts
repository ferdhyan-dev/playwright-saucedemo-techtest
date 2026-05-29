import { test as setup, expect } from '@playwright/test';
import path from 'path';

const authFile = path.join(__dirname, '../../playwright/.auth/user.json');

setup('authenticate', async ({ page }) => {
 
    await page.goto('/');

    await expect(page).toHaveTitle('Swag Labs');
    await page.locator('.input_error.form_input').first().fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.getByRole('button',{name: 'Login'}).click();

    await expect(page.getByText('Products')).toBeVisible();    

    const logoTitle = page.locator('.app_logo');
    await expect(logoTitle).toBeVisible();

  await page.context().storageState({ path: authFile });
});