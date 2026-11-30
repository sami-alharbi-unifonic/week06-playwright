import { test as base, expect } from '@playwright/test';

const users = {
  standard: { username: 'standard_user', password: 'secret_sauce' },
  lockedOut: { username: 'locked_out_user', password: 'secret_sauce' },
};

type Fixtures = {
  users: typeof users;
  login: (username: string, password: string) => Promise<void>;
};

export const test = base.extend<Fixtures>({
  users: async ({}, use) => {
    await use(users);
  },
  login: async ({ page }, use) => {
    await use(async (username, password) => {
      await page.goto('/');
      await page.getByTestId('username').fill(username);
      await page.getByTestId('password').fill(password);
      await page.getByTestId('login-button').click();
    });
  },
});

export { expect };
