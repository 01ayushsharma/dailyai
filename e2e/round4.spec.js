const { test, expect } = require('@playwright/test');

// Round 4: one course catalogue, roadmaps, DSA companies and roles, and the review fixes. Courses come from test/fixtures/courses.
async function signIn(page, email, name = 'E2E Learner', { open = true } = {}) {
  if (open) await page.getByRole('button', { name: 'Log in' }).first().click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('button', { name: 'Email', exact: true }).click();
  await dialog.getByLabel('Email address').fill(email);
  await dialog.getByRole('button', { name: 'Send code' }).click();
  await dialog.getByRole('button', { name: 'fill it' }).click();
  await dialog.getByRole('button', { name: /Verify/ }).click();
  await page.getByPlaceholder('Your name').fill(name);
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('button', { name: 'Profile menu' })).toBeVisible();
}

test('one catalogue: every course in a single list with a price block, no free/paid tabs, old links redirect', async ({ page }) => {
  await page.goto('/#/courses');
  await expect(page.locator('main h1')).toContainText('Courses');
  await expect(page.locator('.tabs')).toHaveCount(0);
  await expect(page.getByText(/Free courses|Paid courses/)).toHaveCount(0);

  const free = page.locator('[data-item]', { hasText: 'Free Course Demo' });
  await expect(free.locator('.price-now')).toHaveText('Free');
  const paid = page.locator('[data-item]', { hasText: 'Course Structure Demo' });
  await expect(paid.locator('.price-now')).toHaveText('₹299');
  await expect(paid.locator('.price-block small')).toHaveText('Included in Pro');

  // only a level filter and a text search
  await expect(page.locator('[data-filters] select')).toHaveCount(1);
  await page.locator('[data-filters] select').selectOption('Advanced');
  await expect(page.locator('[data-item]:not(.hidden)', { hasText: 'Free Course Demo' })).toHaveCount(0);

  for (const old of ['/#/courses/free', '/#/courses/paid', '/#/section/courses']) {
    await page.goto(old);
    await expect(page).toHaveURL(/#\/courses$/);
  }
  await page.goto('/courses/free');
  await expect(page).toHaveURL(/\/courses#\/courses$|\/courses$/);
});

test('a course without written lessons says "Coming soon", and Notify me joins a per-course list after sign-in', async ({ page }) => {
  await page.goto('/#/courses');
  const card = page.locator('[data-item]', { hasText: 'Coming Soon Demo' });
  await expect(card.getByText('Coming soon').first()).toBeVisible();
  await expect(card.locator('[data-act="buy"]')).toHaveCount(0);
  await card.getByRole('button', { name: 'Notify me' }).click();
  await signIn(page, 'notify-e2e@e2e.local', 'E2E Learner', { open: false });
  await expect(page.locator('[data-item]', { hasText: 'Coming Soon Demo' }).getByRole('button', { name: /We will notify you/ })).toBeVisible();
  await page.reload();
  await expect(page.locator('[data-item]', { hasText: 'Coming Soon Demo' }).getByRole('button', { name: /We will notify you/ })).toHaveAttribute('aria-pressed', 'true');
});

test('the pricing page describes free courses inside the comparison table', async ({ page }) => {
  await page.goto('/#/pricing');
  const table = page.locator('table.compare');
  await expect(table.getByRole('row', { name: /^Courses \(/ })).toContainText('free course');
  await expect(table.getByText(/Free courses \(/)).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Browse courses' })).toBeVisible();
});
