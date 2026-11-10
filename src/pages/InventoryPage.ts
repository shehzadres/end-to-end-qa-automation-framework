import { expect, type Locator, type Page } from '@playwright/test';

export class InventoryPage {
  readonly inventoryItems: Locator;
  readonly cartLink: Locator;
  readonly sortDropdown: Locator;
  readonly pageTitle: Locator;

  constructor(private readonly page: Page) {
    this.inventoryItems = page.locator('.inventory_item');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.sortDropdown = page.getByRole('combobox', { name: 'Sort products' });
    this.pageTitle = page.getByText('Products', { exact: true });
  }

  async expectLoaded() {
    await expect(this.pageTitle).toBeVisible();
    await expect(this.inventoryItems).toHaveCount(6);
  }

  async addProduct(productName: string) {
    const product = this.inventoryItems.filter({ hasText: productName });
    await expect(product).toHaveCount(1);
    await product.getByRole('button', { name: 'Add to cart' }).click();
  }

  async openCart() {
    await this.cartLink.click();
  }

  async sortBy(label: string) {
    await this.sortDropdown.selectOption({ label });
  }

  async productNames() {
    return this.page.locator('.inventory_item_name').allTextContents();
  }

  async logout() {
    await this.page.getByRole('button', { name: 'Open Menu' }).click();
    await this.page.getByRole('button', { name: 'Logout' }).click();
  }
}