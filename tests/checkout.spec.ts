import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';

const product = { name: 'Sauce Labs Backpack', price: '$29.99' };
const customer = { firstName: 'Test', lastName: 'Buyer', postalCode: '12345' };

async function goToOverview(page: Page) {
  await page.getByTestId('checkout').click();
  await page.getByTestId('firstName').fill(customer.firstName);
  await page.getByTestId('lastName').fill(customer.lastName);
  await page.getByTestId('postalCode').fill(customer.postalCode);
  await page.getByTestId('continue').click();
}

test.describe('Cart and checkout', () => {
  test.beforeEach(async ({ page, login, users }) => {
    await login(users.standard.username, users.standard.password);

    await page
      .getByTestId('inventory-item')
      .filter({ hasText: product.name })
      .getByRole('button', { name: 'Add to cart' })
      .click();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
    await page.getByTestId('shopping-cart-link').click();
  });

  test('cart shows the added product and price', async ({ page }) => {
    const line = page.getByTestId('inventory-item');

    await expect(line).toHaveCount(1);
    await expect(line.getByTestId('inventory-item-name')).toHaveText(product.name);
    await expect(line.getByTestId('inventory-item-price')).toHaveText(product.price);
    await expect(line.getByTestId('item-quantity')).toHaveText('1');
  });

  test('checkout requires all fields', async ({ page }) => {
    await page.getByTestId('checkout').click();
    const error = page.getByTestId('error');
    const continueButton = page.getByTestId('continue');

    await continueButton.click();
    await expect(error).toHaveText('Error: First Name is required');

    await page.getByTestId('firstName').fill(customer.firstName);
    await continueButton.click();
    await expect(error).toHaveText('Error: Last Name is required');

    await page.getByTestId('lastName').fill(customer.lastName);
    await continueButton.click();
    await expect(error).toHaveText('Error: Postal Code is required');
  });

  test('overview shows the correct order', async ({ page }) => {
    await goToOverview(page);

    await expect(page.getByTestId('title')).toHaveText('Checkout: Overview');
    await expect(page.getByTestId('inventory-item-name')).toHaveText(product.name);
    await expect(page.getByTestId('inventory-item-price')).toHaveText(product.price);
    await expect(page.getByTestId('payment-info-value')).toHaveText('SauceCard #31337');
    await expect(page.getByTestId('shipping-info-value')).toHaveText('Free Pony Express Delivery!');
    await expect(page.getByTestId('subtotal-label')).toHaveText('Item total: $29.99');
    await expect(page.getByTestId('tax-label')).toHaveText('Tax: $2.40');
    await expect(page.getByTestId('total-label')).toHaveText('Total: $32.39');
  });

  test('purchase completes with a confirmation', async ({ page }) => {
    await goToOverview(page);
    await page.getByTestId('finish').click();

    await expect(page.getByTestId('title')).toHaveText('Checkout: Complete!');
    await expect(page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
    await expect(page.getByTestId('shopping-cart-badge')).toBeHidden();
  });
});
