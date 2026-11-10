import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { InventoryPage } from '../src/pages/InventoryPage';
import { users } from '../src/test-data/users';

test.describe('Authentication', () => {
  test('standard user can sign in @smoke', async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);

    await login.goto();
    await login.login(users.standard.username, users.standard.password);

    await expect(page).toHaveURL(/inventory.html/);
    await inventory.expectLoaded();
  });

  test('locked account is prevented from signing in @regression', async ({ page }) => {
    const login = new LoginPage(page);

    await login.goto();
    await login.login(users.locked.username, users.locked.password);

    await login.expectLoginError('Sorry, this user has been locked out');
    await expect(page).toHaveURL(/saucedemo.com\/$/);
  });

  test('empty credentials produce a validation message @regression', async ({ page }) => {
    const login = new LoginPage(page);

    await login.goto();
    await login.login('', '');

    await login.expectLoginError('Username is required');
  });

  test('authenticated user can log out @smoke', async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);

    await login.goto();
    await login.login(users.standard.username, users.standard.password);
    await inventory.expectLoaded();
    await inventory.logout();

    await expect(page).toHaveURL(/saucedemo.com\/$/);
    await expect(login.username).toBeVisible();
  });
});