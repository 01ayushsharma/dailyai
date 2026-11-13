const { test, expect } = require('@playwright/test');

// Signs in through the real modal using the dev OTP shown on screen.
async function signIn(page, email, name) {
  await page.getByRole('button', { name: 'Email' }).click();
  await page.getByLabel('Email address').fill(email);
  await page.getByRole('button', { name: 'Send code' }).click();
  await page.getByRole('button', { name: 'fill it' }).click();
  await page.getByRole('button', { name: /Verify/ }).click();
  if (name) {
    await page.getByPlaceholder('Your name').fill(name);
    await page.getByRole('button', { name: 'Continue' }).click();
  }
}

test('sign up, buy a handbook with mock payment, then read a locked chapter', async ({ page }) => {
  await page.goto('/#/item/hb-rag');
  await expect(page.getByRole('heading', { name: 'RAG & Agentic RAG', level: 1 })).toBeVisible();
  await expect(page).toHaveTitle(/RAG & Agentic RAG \| DailyAI/);

  // chapter 2 is locked for guests
  await page.goto('/#/read/hb-rag/building-a-production-grade-retrieval-pipeline');
  await expect(page.getByText('This chapter is locked')).toBeVisible();

  await page.getByRole('button', { name: /Buy for/ }).first().click();
  await expect(page.getByRole('dialog', { name: 'Your cart' })).toBeVisible();
  await page.getByRole('button', { name: 'Sign in to checkout' }).click();
  await signIn(page, 'learner@e2e.local', 'E2E Learner');

  // sign-in returns to the cart, which is still intact
  await expect(page.getByRole('dialog', { name: 'Your cart' })).toBeVisible();
  await expect(page.getByText('RAG & Agentic RAG').first()).toBeVisible();
  await page.getByRole('button', { name: 'Pay securely' }).click();
  await expect(page.getByRole('heading', { name: 'Secure checkout' })).toBeVisible();
  await page.getByRole('button', { name: /^Pay ₹299/ }).click();
  await expect(page.getByRole('heading', { name: 'Payment successful!' })).toBeVisible();
  await page.getByRole('link', { name: 'Go to My Learning' }).click();

  await expect(page.getByRole('heading', { name: 'My learning' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'RAG & Agentic RAG' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Download PDF' })).toBeVisible();

  // the previously locked chapter now opens, and can be ticked off
  await page.goto('/#/read/hb-rag/building-a-production-grade-retrieval-pipeline');
  await expect(page.getByRole('heading', { name: 'Building a Production-Grade Retrieval Pipeline', level: 1 })).toBeVisible();
  await page.getByRole('button', { name: 'Mark as complete' }).click();
  await expect(page.getByRole('button', { name: /Completed/ })).toBeVisible();
});

test('shareable path URLs map onto the SPA and serve their own meta tags', async ({ page, request }) => {
  const html = await (await request.get('/item/hb-mcp')).text();
  expect(html).toContain('<title>Model Context Protocol (MCP) | DailyAI</title>');
  expect(html).toContain('property="og:image"');

  await page.goto('/item/hb-mcp?utm_source=linkedin&utm_campaign=launch');
  await expect(page).toHaveURL(/#\/item\/hb-mcp$/);
  await expect(page.getByRole('heading', { name: 'Model Context Protocol (MCP)', level: 1 })).toBeVisible();
  expect(await page.evaluate(() => localStorage.getItem('dailyai_utm'))).toContain('linkedin');
});

test('search and level filter find courses', async ({ page }) => {
  await page.goto('/#/section/courses');
  await page.getByLabel('Search Courses', { exact: true }).fill('lora');
  await expect(page.locator('[data-item]:not(.hidden)')).toHaveCount(1);
  await expect(page.locator('[data-item]:not(.hidden)')).toContainText('Fine-tuning');
  await page.getByLabel('Search Courses', { exact: true }).fill('zzzz');
  await expect(page.getByText('Nothing matches your search')).toBeVisible();

  await page.goto('/#/search');
  await page.getByRole('searchbox', { name: 'Search courses' }).fill('mcp server');
  await expect(page.getByRole('link', { name: 'Build Your Own MCP Server' })).toBeVisible();
});

test('modal traps focus and returns it to the trigger', async ({ page }) => {
  await page.goto('/');
  const trigger = page.getByRole('button', { name: 'Sign in' }).first();
  await trigger.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press('Tab');
    expect(await dialog.evaluate((d) => d.contains(document.activeElement))).toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('offline notice and friendly error state', async ({ page, context }) => {
  await page.goto('/');
  await context.setOffline(true);
  await expect(page.getByText('You appear to be offline.')).toBeVisible();
  await page.evaluate(() => { location.hash = '#/item/hb-rag'; });
  await expect(page.getByRole('heading', { name: 'You appear to be offline' })).toBeVisible();
  await context.setOffline(false);
  await page.getByRole('button', { name: 'Try again' }).click();
  await expect(page.getByRole('heading', { name: 'RAG & Agentic RAG', level: 1 })).toBeVisible();
});

test('cookie banner appears only when analytics are configured', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.consent')).toHaveCount(0); // nothing configured in the e2e environment
});

test('admin: orders list, search, and CSV export link', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Sign in' }).first().click();
  await signIn(page, 'admin@e2e.local', 'Admin');
  await page.goto('/#/admin/orders');
  await expect(page.getByRole('heading', { name: 'Admin' })).toBeVisible();
  await expect(page.getByRole('cell', { name: /RAG & Agentic RAG/ }).first()).toBeVisible();
  await page.getByLabel('Search orders').fill('learner@e2e.local');
  await page.getByRole('button', { name: 'Search' }).click();
  await expect(page.getByRole('cell', { name: 'learner@e2e.local' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Export CSV' })).toHaveAttribute('href', /orders\.csv\?q=learner/);

  await page.goto('/#/admin/coupons');
  await expect(page.getByRole('cell', { name: 'LAUNCH20' })).toBeVisible();
  await page.goto('/#/admin/slots');
  await expect(page.getByLabel('Monday')).toHaveValue('19:00, 20:00, 21:00');
});

test('skip link moves focus to the main content without changing the route', async ({ page }) => {
  await page.goto('/#/section/courses');
  await expect(page.getByRole('heading', { name: /📘 Courses/ })).toBeVisible();
  await page.getByRole('link', { name: 'Skip to content' }).focus();
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeVisible(); // revealed while focused
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#\/section\/courses$/);
  await expect(page.locator('main')).toBeFocused();
});
