import { test, expect } from '@playwright/test';
import { CartPage } from '../../../pages/CartPage';
import { logout } from '../../../helpers/functionalHelpers';

test.beforeEach(async ({ page }) => {
    await page.goto('/inventory.html')
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
})

// test.afterEach(async ({ page }) => {
//   await logout(page);
// });


test.describe('All Scenarios Valid', {tag : '@validScenarios'}, () => {

    test('Inventory List', async ({ page }) => {

        await logout(page)

    })

    test('Navigations', async ({ page }) => {
        const linkBacpPack= await page.locator('[data-test="inventory-item-name"]', {hasText : 'Sauce Labs Backpack'})
        await linkBacpPack.click()
        await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack')

        const btnBackToProducts = await page.locator('[id="back-to-products"]')
        await btnBackToProducts.click()
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')

        await logout(page)


    })

    test('Filters and Sorting', async ({ page }) => {
        await page.locator('[data-test="product-sort-container"]').selectOption('za')
        await expect(page.locator('[data-test="active-option"]')).toHaveText('Name (Z to A)')

        await page.locator('[data-test="product-sort-container"]').selectOption({label : 'Price (high to low)'})
        await expect(page.locator('[data-test="active-option"]')).toHaveText('Price (high to low)')

        await logout(page)


    })
    
    test('Cart', async ({ page }) => {

        const cartPage = new CartPage(page);

        await page.locator('[id="add-to-cart-sauce-labs-backpack"]').click()

        await page.locator('[id="add-to-cart-sauce-labs-bike-light"]').click()

        await cartPage.expectCartCount(2)
        await cartPage.open()
        await expect(page).toHaveURL('https://www.saucedemo.com/cart.html')

        await page.locator('[id="continue-shopping"]').click()
        await expect(page.locator('[data-test="title"]')).toHaveText('Products')

        await logout(page)

    })

    test('Checkout', async ({ page }) => {
        const cartPage = new CartPage(page);

        await page.locator('[id="add-to-cart-sauce-labs-backpack"]').click()

        await page.locator('[id="add-to-cart-sauce-labs-bike-light"]').click()

        await cartPage.expectCartCount(2)
        await cartPage.open()
        await expect(page).toHaveURL('https://www.saucedemo.com/cart.html')

        await page.locator('[id="checkout"]').click()
        await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Your Information')

        await page.locator('#first-name').fill('ferdhyan')
        await page.locator('#last-name').fill('wahyu')
        await page.locator('#postal-code').fill('123')
        await page.locator('#continue').click()
        await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Overview')

        await page.locator('[id="finish"]').click()
        await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!')
        await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Complete!');

        await page.locator('[id="back-to-products"]').click()
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')

        await logout(page)

    })
    
    
    
    
    
})
