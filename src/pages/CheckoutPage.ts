import { expect, type Page } from '@playwright/test';

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  async completeCustomerDetails(firstName: string, lastName: string, postalCode: string) {
    await this.page.getByRole('textbox', { name: 'First Name' }).fill(firstName);
    await this.page.getByRole('textbox', { name: 'Last Name' }).fill(lastName);
    await this.page.getByRole('textbox', { name: 'Zip/Postal Code' }).fill(postalCode);
    await this.page.getByRole('button', { name: 'Continue' }).click();
  }

  async continueWithoutCustomerDetails() {
    await this.page.getByRole('button', { name: 'Continue' }).click();
  }

  async expectFormError(message: string | RegExp) {
    await expect(this.page.locator('[data-test="error"]')).toContainText(message);
  }

  async finishOrder() {
    await this.page.getByRole('button', { name: 'Finish' }).click();
  }

  async expectOrderComplete() {
    await expect(this.page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
  }
}