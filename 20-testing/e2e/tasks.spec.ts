import { expect, test } from '@playwright/test';

// This demo has no backend, so the test answers for it. In a real project,
// point this at a test server and let the whole system run.
test('a visitor can add a task', async ({ page }) => {
  await page.route('**/api/tasks', async (route) => {
    if (route.request().method() === 'GET') return route.fulfill({ json: [] });
    const { title } = route.request().postDataJSON();
    return route.fulfill({ status: 201, json: { id: '1', title, completed: false } });
  });

  await page.goto('/');
  await page.getByLabel('New task').fill('Ship it');
  await page.getByRole('button', { name: 'Add' }).click();

  await expect(page.getByRole('listitem')).toHaveText('Ship it');
  await expect(page.getByText('1 task left')).toBeVisible();
});
