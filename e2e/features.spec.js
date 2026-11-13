const { test, expect } = require('@playwright/test');
const ragQuiz = require('../test/fixtures/courses/hb-rag/quiz.json');

async function signIn(page, email, name) {
  await page.getByRole('button', { name: 'Sign in' }).first().click();
  await page.getByRole('button', { name: 'Email' }).click();
  await page.getByLabel('Email address').fill(email);
  await page.getByRole('button', { name: 'Send code' }).click();
  await page.getByRole('button', { name: 'fill it' }).click();
  await page.getByRole('button', { name: /Verify/ }).click();
  await page.getByPlaceholder('Your name').fill(name);
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('button', { name: 'Account menu' })).toBeVisible();
}

const buy = async (page, skus) => {
  const o = await page.request.post('/api/orders', { data: { skus } });
  expect(o.ok()).toBeTruthy();
  const { orderId } = await o.json();
  expect((await page.request.post(`/api/orders/${orderId}/pay-mock`, { data: {} })).ok()).toBeTruthy();
};

test('lessons render diagrams, and the quiz saves attempts', async ({ page }) => {
  await page.goto('/#/read/hb-rag');
  const diagram = page.locator('figure.diagram svg').first();
  await expect(diagram).toBeVisible();
  expect((await diagram.boundingBox()).width).toBeGreaterThan(300);

  await signIn(page, 'quizzer@e2e.local', 'Quiz Taker');
  await buy(page, ['item:hb-rag']);
  await page.goto('/#/quiz/hb-rag');
  await expect(page.getByRole('heading', { name: /quick quiz/ })).toBeVisible();

  await page.getByRole('button', { name: 'Submit answers' }).click();
  await expect(page.getByText('Please answer every question.')).toBeVisible();

  for (const [i, q] of ragQuiz.entries()) await page.locator(`input[name="q${i}"]`).nth(q.answer).check();
  await page.getByRole('button', { name: 'Submit answers' }).click();
  await expect(page.getByRole('heading', { name: 'You scored 5/5' })).toBeVisible();

  await page.getByRole('button', { name: 'Retake quiz' }).click();
  for (const [i, q] of ragQuiz.entries()) await page.locator(`input[name="q${i}"]`).nth((q.answer + 1) % 4).check();
  await page.getByRole('button', { name: 'Submit answers' }).click();
  await expect(page.getByRole('heading', { name: 'You scored 0/5' })).toBeVisible();
  await expect(page.getByText('Best so far: 5/5. Attempts: 2.')).toBeVisible();

  await page.goto('/#/dashboard');
  await expect(page.getByText(/quiz best 5/)).toBeVisible();
  await page.screenshot({ path: 'test-results/dashboard.png', fullPage: true });
});

test('continue banner, bundle upgrade credit and invoice link', async ({ page }) => {
  await page.goto('/');
  await signIn(page, 'upgrader@e2e.local', 'Upgrader');
  await buy(page, ['item:pj-pdf-rag', 'item:pj-support-agent']);

  await page.goto('/#/read/pj-pdf-rag');
  await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
  await page.goto('/#/');
  await expect(page.getByText('Continue where you left off')).toBeVisible();
  await expect(page.getByRole('link', { name: /Chat with Your PDFs/ }).first()).toBeVisible();

  await page.goto('/#/section/projects');
  await page.getByRole('button', { name: /Buy full section/ }).click();
  const cart = page.getByRole('dialog', { name: 'Your cart' });
  await expect(cart.getByText('Credit for AI Projects you already own')).toBeVisible();
  await expect(cart.getByText('-₹398')).toBeVisible();
  await expect(cart.locator('.grand')).toContainText('₹301');
  await page.screenshot({ path: 'test-results/cart-credit.png' });
  await cart.getByRole('button', { name: 'Pay securely' }).click();
  await page.getByRole('button', { name: /^Pay ₹301/ }).click();
  await expect(page.getByRole('heading', { name: 'Payment successful!' })).toBeVisible();
});

test('cheat sheet share buttons, newsletter and legal pages', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/#/item/cs-vector-dbs');
  await expect(page.getByRole('heading', { name: 'Vector Databases', level: 1 })).toBeVisible();
  await page.getByRole('button', { name: 'Copy / share link' }).click();
  await expect(page.getByText('Link copied to clipboard.')).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('http://localhost:3100/item/cs-vector-dbs');
  await expect(page.getByRole('link', { name: 'Share on LinkedIn' })).toHaveAttribute('href', /linkedin\.com\/sharing\/share-offsite\/\?url=http%3A%2F%2Flocalhost%3A3100%2Fitem%2Fcs-vector-dbs/);

  await page.getByLabel('Get GenAI interview tips by email').fill('reader@e2e.local');
  await page.getByRole('button', { name: 'Subscribe' }).click();
  await expect(page.getByText('Thanks for subscribing!')).toBeVisible();

  await page.goto('/#/legal/privacy');
  await expect(page.getByRole('heading', { name: 'Privacy Policy', level: 1 })).toBeVisible();
  await expect(page).toHaveTitle(/Privacy Policy \| DailyAI/);
});

test('account: data export link and deletion', async ({ page }) => {
  await page.goto('/');
  await signIn(page, 'leaver@e2e.local', 'Leaver');
  await page.goto('/#/profile');
  await expect(page.getByRole('link', { name: 'Download my data (JSON)' })).toHaveAttribute('href', '/api/me/export');
  const exported = await page.request.get('/api/me/export');
  expect((await exported.json()).account.email).toBe('leaver@e2e.local');

  await page.getByRole('button', { name: 'Delete my account' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByLabel('Type DELETE to confirm').fill('DELETE');
  await dialog.getByRole('button', { name: 'Permanently delete my account' }).click();
  await expect(page.getByText('Your account has been deleted.')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Sign in' }).first()).toBeVisible();
});

test('book a 1:1 call, admin adds the meeting link, the customer sees it and can download the calendar file', async ({ page, browser }) => {
  await page.goto('/');
  await signIn(page, 'caller@e2e.local', 'Caller');
  await buy(page, ['call:mock-interview']);
  await page.goto('/#/dashboard');
  await page.getByRole('button', { name: 'Pick a time slot' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.locator('[data-slot]').nth(2).click();
  await dialog.getByLabel('What do you want to focus on?').fill('RAG design');
  await dialog.getByRole('button', { name: /^Confirm/ }).click();
  await expect(page.getByText('Session booked!')).toBeVisible();
  await expect(page.getByText('The meeting link will appear here')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Add to calendar' })).toBeVisible();

  const adminCtx = await browser.newContext();
  const admin = await adminCtx.newPage();
  await admin.goto('http://localhost:3100/');
  await signIn(admin, 'admin3@e2e.local', 'Admin Three');
  await admin.goto('http://localhost:3100/#/admin/calls');
  await admin.getByRole('row', { name: /caller@e2e.local/ }).getByRole('button', { name: 'Edit' }).click();
  const modal = admin.getByRole('dialog');
  await modal.getByLabel('Meeting link').fill('https://meet.example.com/e2e-room');
  await modal.getByLabel(/Private notes/).fill('Strong candidate');
  await modal.getByRole('button', { name: 'Save' }).click();
  await expect(admin.getByText('Saved.')).toBeVisible();
  await adminCtx.close();

  await page.reload();
  await expect(page.getByRole('link', { name: 'Join meeting' })).toHaveAttribute('href', 'https://meet.example.com/e2e-room');
  const ics = await page.request.get(await page.getByRole('link', { name: 'Add to calendar' }).getAttribute('href'));
  expect(await ics.text()).toContain('BEGIN:VEVENT');
  expect(await page.content()).not.toContain('Strong candidate');
});

test('admin: grant access, reply to a message, add a coupon, edit slots', async ({ page, request }) => {
  // data for the admin to act on
  await request.post('/api/contact', { data: { name: 'Meera', email: 'meera@e2e.local', message: 'Do you offer group sessions?' } });

  await page.goto('/');
  await signIn(page, 'admin2@e2e.local', 'Admin Two');

  await page.goto('/#/admin/users');
  await page.getByLabel('Search users').fill('upgrader@e2e.local');
  await page.getByRole('button', { name: 'Search' }).click();
  await page.getByRole('button', { name: 'Manage access' }).first().click();
  const dialog = page.getByRole('dialog');
  await dialog.getByLabel('Access to grant').selectOption('item|hb-python');
  await dialog.getByRole('button', { name: 'Grant' }).click();
  await expect(dialog.locator('li', { hasText: 'Python for AI Engineers' })).toBeVisible();

  await page.goto('/#/admin/messages');
  await page.getByPlaceholder('Reply by email to meera@e2e.local').fill('Yes, we can arrange group sessions.');
  await page.getByRole('button', { name: 'Send reply' }).click();
  await expect(page.getByText('Reply sent.')).toBeVisible();

  await page.goto('/#/admin/coupons');
  await page.getByPlaceholder('CODE').fill('E2E15');
  await page.getByLabel('Percent off').fill('15');
  await page.getByRole('button', { name: 'Save coupon' }).click();
  await expect(page.getByRole('cell', { name: 'E2E15' })).toBeVisible();

  await page.goto('/#/admin/slots');
  await page.getByLabel('Monday').fill('18:30, 19:00');
  await page.getByRole('button', { name: 'Save availability' }).click();
  await expect(page.getByText('Availability saved.')).toBeVisible();
  await page.getByLabel('Monday').fill('19:00, 20:00, 21:00');
  await page.getByRole('button', { name: 'Save availability' }).click();
});
