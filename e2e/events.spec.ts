import { test, expect } from '@playwright/test';

test.describe('Events Page', () => {
  test('should load events page with heading', async ({ page }) => {
    await page.goto('/events');
    await expect(page.locator('text=ARTONE')).toBeVisible();
  });

  test('should display filter buttons', async ({ page }) => {
    await page.goto('/events');
    await expect(page.locator('text=전체')).toBeVisible();
    await expect(page.locator('text=전시')).toBeVisible();
    await expect(page.locator('text=클래식')).toBeVisible();
  });

  test('should have responsive grid layout', async ({ page }) => {
    await page.goto('/events');
    const grid = page.locator('.grid');
    await expect(grid).toBeVisible();
  });
});
