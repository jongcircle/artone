import { test, expect } from '@playwright/test';

test.describe('Homepage', () => {
  test('should load with ARTONE branding', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('text=ARTONE')).toBeVisible();
  });

  test('should have admin console link', async ({ page }) => {
    await page.goto('/');
    const adminLink = page.locator('a[href="/admin"]');
    await expect(adminLink).toBeVisible();
  });

  test('should have events browsing link', async ({ page }) => {
    await page.goto('/');
    const eventsLink = page.locator('a[href="/events"]');
    await expect(eventsLink).toBeVisible();
  });
});
