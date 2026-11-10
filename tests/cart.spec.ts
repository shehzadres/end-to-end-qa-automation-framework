import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { InventoryPage } from '../src/pages/InventoryPage';
import { CartPage } from '../src/pages/CartPage';
import { users, products } from '../src/test-data/users';

test.describe('Shopping cart', () => {
  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(users.standard.username, users.standard.password);
  });

  test('user can add a product and see it in the cart @smoke', async ({ page }) => {
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);

    await inventory.addProduct(products.backpack);
    await inventory.openCart();

    await expect(page).toHaveURL(/cart.html/);
    await cart.expectProduct(products.backpack);
  });

  test('user can add and remove a product @regression', async ({ page }) => {
    const inventory = new InventoryPage(page);

    await inventory.addProduct(products.bikeLight);
    const product = inventory.inventoryItems.filter({ hasText: products.bikeLight });
    await product.getByRole('button', { name: 'Remove' }).click();
    await inventory.openCart();

    const cart = new CartPage(page);
    await cart.expectEmpty();
  });

  test('products can be sorted by name descending @regression', async ({ page }) => {
    const inventory = new InventoryPage(page);

    await inventory.sortBy('Name (Z to A)');
    const names = await inventory.productNames();
    const sortedNames = [...names].sort((a, b) => b.localeCompare(a));

    expect(names).toEqual(sortedNames);
  });
});