import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/')
    await expect(page).toHaveTitle('Swag Labs')
})

test.afterEach(async ({ page }) => {
    await page.waitForTimeout(1000)
})



test.describe('Login Logout', {tag : '@login'}, () => {

    test('Login Valid', async ({ page }) => {
        
        await page.locator('[id="user-name"]').fill('standard_user')
        await page.locator('[id="password"]').fill('secret_sauce')

        await page.getByRole('button', {name: 'Login'}).click()
        await expect(page).toHaveTitle('Swag Labs')

    })

    test('invalid Login Username Salah', async ({ page }) => {
        
        await page.locator('[id="user-name"]').fill('standard_salah')
        await page.locator('[id="password"]').fill('secret_sauce')

        await page.getByRole('button', {name: 'Login'}).click()
        await expect(page.locator('[data-test="error"]')).toBeVisible()

    })

    test('invalid Login Password Salah', async ({ page }) => {
        
        await page.locator('[id="user-name"]').fill('standard_user')
        await page.locator('[id="password"]').fill('secret_salah')

        await page.getByRole('button', {name: 'Login'}).click()
        await expect(page.locator('[data-test="error"]')).toBeVisible()

    })

    test('Logout', async ({ page }) => {
        
        await page.locator('[id="user-name"]').fill('standard_user')
        await page.locator('[id="password"]').fill('secret_sauce')

        await page.getByRole('button', {name: 'Login'}).click()
        await expect(page).toHaveTitle('Swag Labs')

        await page.locator('[id="react-burger-menu-btn"]').click()

        await page.locator('[id="logout_sidebar_link"]').click()

        await expect(page.locator('#login-button')).toBeVisible()

    })
    
    
})
