import { test, expect, Page } from '@playwright/test';

export async function logout(page: Page) {
  const menuButton = page.locator('#react-burger-menu-btn');

  if (await menuButton.isVisible()) {
    await menuButton.click();
    await page.locator('#logout_sidebar_link').click();
    await expect(page.locator('#login-button')).toBeVisible();
  }
}

