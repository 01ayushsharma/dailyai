const fs = require('node:fs');
const path = require('node:path');
const { test, expect } = require('@playwright/test');

// The RAG handbook's interview questions (**Qn. ...** lines) become its flashcards.
const ragDir = path.join(__dirname, '..', 'test', 'fixtures', 'courses', 'hb-rag', 'handbook');
const ragCards = fs.readdirSync(ragDir).map((f) => fs.readFileSync(path.join(ragDir, f), 'utf8')).join('\n').match(/^\*\*Q\d+\./gm).length;

test('practise interview questions as flashcards, in the Practice page and the reader, and see the streak', async ({ page }) => {
  await page.goto('/#/practice');
  const dialog = page.getByRole('dialog'); // the page asks guests to sign in
  await dialog.getByRole('button', { name: 'Email', exact: true }).click();
  await dialog.getByLabel('Email address').fill('practice@e2e.local');
  await dialog.getByRole('button', { name: 'Send code' }).click();
  await dialog.getByRole('button', { name: 'fill it' }).click();
  await dialog.getByRole('button', { name: /Verify/ }).click();
  await page.getByPlaceholder('Your name').fill('Practice Learner');
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByRole('heading', { name: 'Practice', level: 1 })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Interview Rapid-Fire' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'See RAG & Agentic RAG' })).toBeVisible(); // locked until bought

  await page.getByRole('link', { name: 'Practise all 40' }).click();
  await expect(page.getByText('Card 1 of 40')).toBeVisible();
  await expect(page.getByText('Model answer')).toHaveCount(0);
  await page.getByRole('button', { name: 'Show answer' }).click();
  await expect(page.getByText('Model answer')).toBeVisible();
  await page.getByRole('button', { name: /Knew it/ }).click();
  await expect(page.getByText('Card 2 of 40')).toBeVisible();
  await page.keyboard.press('Space'); // keyboard only: reveal, then "didn't know"
  await expect(page.getByText('Model answer')).toBeVisible();
  await page.keyboard.press('d');
  await expect(page.getByText('Card 3 of 40')).toBeVisible();

  // practice mode inside the reader, once the handbook is owned
  const order = await (await page.request.post('/api/orders', { data: { skus: ['item:hb-rag'] } })).json();
  expect((await page.request.post(`/api/orders/${order.orderId}/pay-mock`, { data: {} })).ok()).toBeTruthy();
  await page.goto('/#/read/hb-rag/interview-questions-rag-agentic-rag');
  await page.getByRole('button', { name: 'Practice mode' }).click();
  await expect(page.getByText(`Card 1 of ${ragCards} · RAG & Agentic RAG`)).toBeVisible();
  await page.getByRole('button', { name: 'Show answer' }).click();
  await page.getByRole('button', { name: /Knew it/ }).click();
  await page.getByRole('button', { name: 'Back to reading' }).click();
  await expect(page.getByRole('heading', { name: 'Interview Questions: RAG & Agentic RAG', level: 1 })).toBeVisible();

  await page.goto('/#/dashboard');
  await expect(page.getByText(/🔥 1 day streak/)).toBeVisible();
  await expect(page.getByRole('heading', { name: /cards? due today|All caught up/ })).toBeVisible();
});
