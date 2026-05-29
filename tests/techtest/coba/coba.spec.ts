import { test, expect } from '@playwright/test';


test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await expect(page).toHaveTitle('Swag Labs');

})

test.afterEach(async ({ page }) => {
    await page.waitForTimeout(2000);
})



test.describe('All Group', {tag:'@allGroup'},() => {


    test.describe('Valid Group', {tag:'@validGroup'},() => {
        


            test('login valid', async ({ page }) => {

                await page.locator('.input_error.form_input').first().fill('standard_user');
                await page.locator('#password').fill('secret_sauce');
                await page.getByRole('button',{name: 'Login'}).click();

                await expect(page.getByText('Products')).toBeVisible();    

                const logoTitle = page.locator('.app_logo');
                await expect(logoTitle).toBeVisible();
            })

            test('Add to Cart', async ({ page }) => {

                await page.locator('[class = "input_error form_input"]').first().fill('standard_user');

                const fieldPassword = page.locator('#password');
                await fieldPassword.fill('secret_sauce');

                const btnLogin = page.getByRole('button').filter({hasText : 'Login'});
                await btnLogin.click();

                await page.waitForTimeout(2000);

                await expect(page.getByText('Products')).toBeVisible();

                const btnBackPackAddToCart = page.getByRole('button').filter({hasText : "Add to cart"});
                await btnBackPackAddToCart.first().click();

                await page.getByRole('link', {name: "Sauce Labs Bike Light"}).nth(1).click();

                const btnBikeLightAddToCart = page.getByRole('button').filter({hasText : "Add to cart", });
                await btnBikeLightAddToCart.click();

                await expect(page.getByRole('button').filter({hasText : "Remove"}));

                

            })


    })

    test.describe('Invalid Group', {tag:'@invalidGroup'},() => {
        
        test('login invalid', async ({ page }) => {

                await page.locator('.input_error.form_input').first().fill('standard_userr');
                await page.locator('#password').fill('secret_saucee');
                await page.getByRole('button',{name: 'Login'}).click();

                await expect(page.getByText('Products')).toBeVisible();    
            })

    })

})