import { test } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { InventoryPage } from '../src/pages/InventoryPage';
import { CartPage } from '../src/pages/CartPage';
import { CheckoutPage } from '../src/pages/CheckoutPage';
import { users, products, checkoutCustomer } from '../src/test-data/users';

test.describe('Checkout', () => {
  test('standard user can complete a purchase @smoke @regression', async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);

    await login.goto();
    await login.login(users.standard.username, users.standard.password);
    await inventory.addProduct(products.backpack);
    await inventory.openCart();
    await cart.checkout();
    await checkout.completeCustomerDetails(
      checkoutCustomer.firstName,
      checkoutCustomer.lastName,
      checkoutCustomer.postalCode
    );
    await checkout.finishOrder();
    await checkout.expectOrderComplete();
  });

  test('checkout rejects missing customer information @regression', async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);

    await login.goto();
    await login.login(users.standard.username, users.standard.password);
    await inventory.addProduct(products.backpack);
    await inventory.openCart();
    await cart.checkout();
    await checkout.continueWithoutCustomerDetails();

    await checkout.expectFormError('Error: First Name is required');
  });
});