import { test, expect } from './fixtures';

test.describe('Authentication', () => {
  test('standard user can log in', async ({ page, login, users }) => {
    await login(users.standard.username, users.standard.password);

    await expect(page.getByTestId('title')).toHaveText('Products');
    await expect(page.getByTestId('inventory-list')).toBeVisible();
  });

  test('locked out user is rejected', async ({ page, login, users }) => {
    await login(users.lockedOut.username, users.lockedOut.password);

    await expect(page.getByTestId('error')).toHaveText(
      'Epic sadface: Sorry, this user has been locked out.',
    );
    await expect(page.getByTestId('login-button')).toBeVisible();
  });

  test('wrong password is rejected', async ({ page, login, users }) => {
    await login(users.standard.username, 'wrong_password');

    await expect(page.getByTestId('error')).toHaveText(
      'Epic sadface: Username and password do not match any user in this service',
    );
  });

  test('username is required', async ({ page, login, users }) => {
    await login('', users.standard.password);

    await expect(page.getByTestId('error')).toHaveText(
      'Epic sadface: Username is required',
    );
  });

  test('password is required', async ({ page, login, users }) => {
    await login(users.standard.username, '');

    await expect(page.getByTestId('error')).toHaveText(
      'Epic sadface: Password is required',
    );
  });

  test('user can log out', async ({ page, login, users }) => {
    await login(users.standard.username, users.standard.password);

    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.getByTestId('logout-sidebar-link').click();

    await expect(page.getByTestId('login-button')).toBeVisible();
    await expect(page.getByTestId('inventory-list')).toBeHidden();
  });
});
