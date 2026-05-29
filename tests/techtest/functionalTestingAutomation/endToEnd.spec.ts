import { test, expect } from '@playwright/test';
import { CartPage } from '../../../pages/CartPage';
import { logout } from '../../../helpers/functionalHelpers';

test.beforeEach(async ({ page }) => {
    await page.goto('/inventory.html')
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
})

test('endToEnd', async ({ page }) => {
    const cartPage = new CartPage(page);

    await page.locator('[id="add-to-cart-sauce-labs-backpack"]').click()
    await page.locator('[id="add-to-cart-sauce-labs-bike-light"]').click()
    await cartPage.expectCartCount(2)

    await cartPage.open()
    await expect(page).toHaveURL('https://www.saucedemo.com/cart.html')

    await page.locator('[id="remove-sauce-labs-bike-light"]').click();

    await page.locator('[id="continue-shopping"]').click()
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')

    await page.locator('[data-test="product-sort-container"]').selectOption({label : 'Name (Z to A)'})
    await page.getByRole('link', {name : 'Sauce Labs Fleece Jacket'}).last().click()
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=5')
    await page.locator('[id="add-to-cart"]').click

    await page.locator('[id="back-to-products"]').click()
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')

    await page.locator('[data-test="product-sort-container"]').selectOption('hilo')
    await page.locator('[id="add-to-cart-sauce-labs-bolt-t-shirt"]').click()
    await expect(page.locator('[id="remove-sauce-labs-bolt-t-shirt"]')).toHaveText('Remove')

    await cartPage.open()

    await page.locator('[id="checkout"]').click()
    await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Your Information')

    await page.locator('[id="first-name"]').fill('Ferdhyan')
    await page.locator('[id="last-name"]').fill('Wahyu')
    await page.locator('[id="postal-code"]').fill('123')

    await page.locator('#continue').click()
    await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Overview')

    await page.locator('[id="finish"]').click()
    await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!')
    
    await page.locator('[id="back-to-products"]').click()
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')

    await logout(page)



})


