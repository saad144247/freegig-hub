import { test, expect } from '@playwright/test';

test.describe('FreeGig Hub E2E Flow', () => {
  test('filters jobs, submits a validated proposal, and persists across reload', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { name: /Open Freelance Gigs \(6\)/i })).toBeVisible();

    await page.getByLabel(/Search jobs by title, skill, or client/i).fill('Next.js');
    await expect(page.getByRole('heading', { name: /Open Freelance Gigs \(1\)/i })).toBeVisible();
    await page.getByLabel(/Search jobs by title, skill, or client/i).fill('');
    await expect(page.getByRole('heading', { name: /Open Freelance Gigs \(6\)/i })).toBeVisible();

    await page.getByRole('button', { name: /Submit Proposal/i }).first().click();
    const drawer = page.getByRole('dialog');
    await expect(drawer).toBeVisible();

    await drawer.getByRole('button', { name: /Send Proposal/i }).click();
    await expect(drawer.getByText(/Cover letter must be at least 25 characters/i)).toBeVisible();

    await drawer
      .getByLabel(/Cover Letter/i)
      .fill('Experienced React 19 and TypeScript engineer ready to deliver on schedule.');
    await drawer.getByRole('button', { name: /Send Proposal/i }).click();

    await expect(drawer).not.toBeVisible();
    await page.reload();
    await expect(page.getByText(/1 Sent/i)).toBeVisible();
  });
});