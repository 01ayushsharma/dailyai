const { test, expect } = require('@playwright/test');

// The fixture course test/fixtures/courses/fx-course: a free module, a lesson that is not written yet,
// a paid module with a lesson and a quiz, and an empty module.
async function signIn(page, email, name) {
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

test('a course shows modules, chapters and lessons; free modules open after sign-in; quiz lessons are graded', async ({ page }) => {
  await page.goto('/#/item/fx-course');
  await expect(page.getByRole('heading', { name: 'Course Structure Demo' })).toBeVisible();
  const head = page.locator('.syllabus-head');
  await expect(head).toContainText('3 modules');
  await expect(head).toContainText('Written so far');
  await expect(head).toContainText('2 lessons');
  await expect(head).toContainText('1 quiz');
  const modules = page.locator('details.module');
  await expect(modules).toHaveCount(3);
  await expect(modules.nth(0)).toHaveAttribute('open', '');
  // Chapters are collapsible: only the one holding the next lesson starts open.
  const firstChapter = modules.nth(0).locator('details.mod-chapter');
  await expect(firstChapter).toHaveAttribute('open', '');
  await expect(firstChapter.locator('summary')).toContainText('Getting started');
  await expect(firstChapter.locator('summary')).toContainText('2 lessons');
  await expect(modules.nth(0).locator('.soon')).toContainText('Setting up');
  await modules.nth(1).locator(':scope > summary').click();
  const paidChapter = modules.nth(1).locator('details.mod-chapter');
  await expect(paidChapter).not.toHaveAttribute('open', '');
  await expect(paidChapter.locator('summary')).toContainText('1 lesson');
  await expect(paidChapter.locator('summary')).toContainText('1 quiz');
  await expect(paidChapter.getByText('First principles')).toBeHidden();
  await paidChapter.locator('summary').click();
  await expect(paidChapter.getByText('First principles')).toBeVisible();
  await expect(modules.nth(2)).toContainText('Coming soon');
  await modules.nth(2).locator('summary').click();
  await expect(modules.nth(2)).toContainText('12 lessons planned');

  // Free module: sign in and read.
  await page.getByRole('link', { name: 'Start the free module' }).click();
  await signIn(page, 'course-e2e@e2e.local', 'Course Learner');
  await expect(page.locator('.reader article')).toContainText('This lesson lives in a free module.');
  await expect(page.locator('.reader article .crumbs')).toHaveText('Basics › Getting started');
  await expect(page.locator('.toc-module')).toHaveText(['Basics', 'Going deeper']);
  await expect(page.locator('details.toc-mod').nth(0)).toHaveAttribute('open', '');
  await expect(page.locator('details.toc-mod').nth(1)).not.toHaveAttribute('open', '');

  // Buy the course, then take the quiz lesson.
  const o = await (await page.request.post('/api/orders', { data: { skus: ['item:fx-course'] } })).json();
  expect((await page.request.post(`/api/orders/${o.orderId}/pay-mock`, { data: {} })).ok()).toBeTruthy();
  await page.goto('/#/read/fx-course/check-your-understanding');
  await expect(page.getByRole('heading', { name: 'Check your understanding' })).toBeVisible();
  await page.getByRole('button', { name: 'Submit answers' }).click();
  await expect(page.getByRole('alert').filter({ hasText: 'Please answer every question.' })).toBeVisible();
  await page.getByLabel('In <module-id>/<lesson-id>.md').check();
  await page.getByLabel('The server refuses to start').check();
  await page.getByRole('button', { name: 'Submit answers' }).click();
  await expect(page.getByRole('heading', { name: 'You scored 1/2' })).toBeVisible();
  await expect(page.getByText('Right answer: It is shown as coming soon')).toBeVisible();

  await page.goto('/#/item/fx-course');
  await expect(page.locator('details.module').nth(1)).toContainText('1/2 done');
});
