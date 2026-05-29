import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
  }

  async open() {
    await this.cartLink.click();
  }

  async expectCartCount(count: number) {
    await expect(this.cartLink).toContainText(String(count));
  }
}