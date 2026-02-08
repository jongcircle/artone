import { test, expect } from '@playwright/test';

test.describe('Admin Dashboard', () => {
  test('should load admin dashboard', async ({ page }) => {
    await page.goto('/admin');
    await expect(page.locator('text=ARTONE')).toBeVisible();
  });

  test('should have navigation links', async ({ page }) => {
    await page.goto('/admin');
    await expect(page.locator('a[href="/admin/events"]')).toBeVisible();
    await expect(page.locator('a[href="/admin/venues"]')).toBeVisible();
  });

  test('should navigate to events list with create button', async ({ page }) => {
    await page.goto('/admin/events');
    await expect(page.locator('a[href="/admin/events/new"]')).toBeVisible();
  });

  test('should load event creation form', async ({ page }) => {
    await page.goto('/admin/events/new');
    await expect(page.locator('text=기본 정보')).toBeVisible();
    await expect(page.locator('input[type="text"]').first()).toBeVisible();
  });
});
