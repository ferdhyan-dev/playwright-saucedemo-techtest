import { test, expect } from '@playwright/test';
import { CartPage } from '../../pages/CartPage';
import path from 'node:path';


test.beforeEach(async ({ page }) => {
    await page.waitForTimeout(2000);
    await page.goto('/inventory.html')
})

test.describe('valid', {tag: '@validGroup'},() => {

    test('coba', async ({ page }) => {

    const cartPage = new CartPage(page);

        await page.getByRole('button').filter({hasText: 'Add to cart'}).nth(4).click()

        const shirtRedItem = page.getByRole('link', {name: 'Test.allTheThings() T-Shirt (Red)'}).last();
        await shirtRedItem.click()

        const btnShirtRedIitem = page.locator('[id = "add-to-cart"]');
        await btnShirtRedIitem.click()

        const btnBackToProducts = page.getByRole('button', {name : "Back to products"});
        await btnBackToProducts.click()

        const btnBikeLightAddToCart = page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]');
        await btnBikeLightAddToCart.click()

        const btnFilter = page.locator('[data-test="product-sort-container"]');
        await btnFilter.selectOption('za');

        const btnBiltShirtAddToCart = page.locator('[id="add-to-cart-sauce-labs-bolt-t-shirt"]');
        await btnBiltShirtAddToCart.click()

        await cartPage.open();

        await page.locator('[id="remove-test.allthethings()-t-shirt-(red)"]').click();

        await page.getByRole('button', {name : 'Continue Shopping'}).click()

        const btnBacpPackAddToCart = page.locator('[id="add-to-cart-sauce-labs-backpack"]');
        await btnBacpPackAddToCart.click()

        await cartPage.open()
        // await cartPage.expectCartCount(3)

        await page.locator('[id="checkout"]').click()

        await page.locator('[data-test="firstName"]').fill('tes');

        await page.locator('#last-name').fill('tes2')

        await page.locator('[id="postal-code"]').fill('123')

        await page.getByRole('button', {name : 'Continue'}).click()

        await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Overview');

        await page.locator('[id="finish"]').click()

        await expect(page.locator ('[data-test="complete-header"]')).toHaveText('Thank you for your order!');

        await page.getByRole('button', {name : 'Back Home'}).click()

        await page.locator('[id="react-burger-menu-btn"]').click()

        await page.locator('[data-test="logout-sidebar-link"]').click()

        await expect(page).toHaveURL('https://www.saucedemo.com/')


            // alert muncul
            //         page.on('dialog', async (dialog) => {
            //   console.log('Alert muncul:', dialog.message());
            //   await dialog.accept();
            // });
            // await page.locator('[id="finish"]').click();


            // Code 2: cek apakah ada alert, kalau ada accept, kalau tidak ada lanjut

            // let alertMuncul = false;

            // page.once('dialog', async (dialog) => {
            //   alertMuncul = true;
            //   console.log('Alert muncul:', dialog.message());
            //   await dialog.accept();
            // });

            // await page.locator('[id="finish"]').click();

            // await page.waitForTimeout(1000);

            // if (!alertMuncul) {
            //   console.log('Tidak ada alert, lanjut test...');
            // }


            // Code 3: alert wajib ada, tunggu sampai benar-benar muncul lalu accept

            // const dialogPromise = page.waitForEvent('dialog');

            // await page.locator('[id="finish"]').click();

            // const dialog = await dialogPromise;
            // console.log('Alert muncul:', dialog.message());

            // expect(dialog.message()).toContain('pesanan anda berhasil');

            // await dialog.accept();

    })
    
})

test.describe('invalid', {tag: '@invalidGroup'}, () => {
    
test.only('invalid', async ({ page }) => {
    
        const cartPage = new CartPage(page);

        await page.getByRole('button').filter({hasText: 'Add to cart'}).nth(4).click()

        const shirtRedItem = page.getByRole('link', {name: 'Test.allTheThings() T-Shirt (Red)'}).last();
        await shirtRedItem.click()

        const btnShirtRedIitem = page.locator('[id = "add-to-cart"]');
        await btnShirtRedIitem.click()

        const btnBackToProducts = page.getByRole('button', {name : "Back to productss"}); //penyebab error
        await btnBackToProducts.click()

        const btnBikeLightAddToCart = page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]');
        await btnBikeLightAddToCart.click()

        const btnFilter = page.locator('[data-test="product-sort-container"]');
        await btnFilter.selectOption('za');

        const btnBiltShirtAddToCart = page.locator('[id="add-to-cart-sauce-labs-bolt-t-shirt"]');
        await btnBiltShirtAddToCart.click()

        await cartPage.open();

        await page.locator('[id="remove-test.allthethings()-t-shirt-(red)"]').click();

        await page.getByRole('button', {name : 'Continue Shopping'}).click()

        const btnBacpPackAddToCart = page.locator('[id="add-to-cart-sauce-labs-backpack"]');
        await btnBacpPackAddToCart.click()

        await cartPage.open()
        // await cartPage.expectCartCount(3)

        await page.locator('[id="checkout"]').click()

        await page.locator('[data-test="firstName"]').fill('tes');

        await page.locator('#last-name').fill('tes2')

        await page.locator('[id="postal-code"]').fill('123')

        await page.getByRole('button', {name : 'Continue'}).click()

        await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Overview');

        await page.locator('[id="finish"]').click()

        await expect(page.locator ('[data-test="complete-header"]')).toHaveText('Thank you for your order!');

        await page.getByRole('button', {name : 'Back Home'}).click()

        await page.locator('[id="react-burger-menu-btn"]').click()

        await page.locator('[data-test="logout-sidebar-link"]').click()

        await expect(page).toHaveURL('https://www.saucedemo.com/')

})



})

test.describe.skip('Invalid Login Only', {tag: '@invalidLogin'}, () => {
    
    // test.use({ storageState: { cookies: [], origins: [] } });

    test('invalid Login', async ({ page }) => {

    const cartPage = new CartPage(page);

    await page.goto('/');

    await page.locator('#user-name').fill('standard_userr')
    await page.locator('[id="password"]').fill('secret_saucee')
    await page.locator('[id="login-button"]').click()

    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

    })

})


