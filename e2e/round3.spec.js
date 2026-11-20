const { test, expect } = require('@playwright/test');

// Round 3: navigation (desktop, mobile, keyboard), roadmaps, free and shared courses, the placement quiz, bookmarks,
// cheat sheets and a redirect from an archived course. Courses come from test/fixtures/courses.
// `open: false` when the page has already opened the sign-in dialog itself (a locked or free lesson does).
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
const topBar = (page) => page.locator('.nav-links > .nav-group > .nav-top, .nav-links > a.nav-top:not(.nav-extra a)');
const labels = async (page) => (await topBar(page).allInnerTexts()).map((t) => t.replace(/\s*▾/, '').trim());

test('top bar: signed out has Courses, Cheat Sheets, Roadmaps, Practice and Pricing; the menus list the agreed links', async ({ page }) => {
  await page.goto('/');
  expect(await labels(page)).toEqual(['Courses', 'Cheat Sheets', 'Roadmaps', 'Practice', 'Pricing']);
  await expect(page.getByRole('button', { name: 'Log in' }).first()).toBeVisible();
  await expect(page.getByRole('button', { name: 'Start free' }).first()).toBeVisible();
  await page.locator('.nav-group').first().hover();
  const courses = page.locator('.nav-group').first().locator('.nav-drop a');
  await expect(courses.locator('b')).toHaveText(['Free courses', 'Paid courses', 'AI Projects', 'Not sure where to start?']);
  await page.locator('.nav-group').nth(1).hover();
  await expect(page.locator('.nav-group').nth(1).locator('.nav-drop a b')).toHaveText(['DSA', 'Interview flashcards', '1:1 mock interviews & mentorship']);
});

test('top bar: signed in adds Home and My Learning, drops Pricing, and the Profile menu has Bookmarks, Profile & account and Log out', async ({ page }) => {
  await page.goto('/');
  await signIn(page, 'nav-learner@e2e.local');
  expect(await labels(page)).toEqual(['Home', 'My Learning', 'Courses', 'Cheat Sheets', 'Roadmaps', 'Practice']);
  await page.getByRole('button', { name: 'Profile menu' }).click();
  const menu = page.locator('#usermenu');
  await expect(menu.locator('a, button')).toHaveText(['Bookmarks', 'Notes', 'Profile & account', 'Log out']);
  await menu.getByRole('link', { name: 'Bookmarks' }).click();
  await expect(page).toHaveURL(/#\/bookmarks$/);
  await expect(page.getByRole('heading', { name: /Bookmarks/ })).toBeVisible();
});

test('mobile: a bottom bar gives the five main places and the menu button lists everything', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto('/');
  const bar = page.getByRole('navigation', { name: 'Quick links' });
  await expect(bar).toBeVisible();
  await expect(bar.locator('a, button')).toHaveText([/Home/, /Courses/, /Cheat Sheets/, /Practice/, /Profile/]);
  await bar.getByRole('link', { name: 'Courses' }).click();
  await expect(page).toHaveURL(/#\/courses$/);
  await expect(bar.getByRole('link', { name: 'Courses' })).toHaveAttribute('aria-current', 'page');
  await page.getByRole('button', { name: 'Menu' }).click();
  const menu = page.locator('#navlinks');
  for (const name of ['Free courses', 'Paid courses', 'AI Projects', 'Cheat Sheets', 'Roadmaps', 'DSA', 'Interview flashcards', 'Pricing', 'Contact']) {
    await expect(menu.getByRole('link', { name: new RegExp(`^\\s*${name}`) }).first()).toBeVisible();
  }
  await expect(menu.getByRole('button', { name: 'Log in' })).toBeVisible();
  // the bar must not exist on desktop
  await page.setViewportSize({ width: 1366, height: 800 });
  await expect(bar).toBeHidden();
});

test('keyboard only: Tab reaches the Courses menu, opens it, and Enter follows a link', async ({ page }) => {
  await page.goto('/');
  await page.locator('#main').focus();
  await page.keyboard.press('Shift+Tab'); // back to the header area
  const coursesLink = page.locator('.nav-group').first().locator('.nav-top');
  await coursesLink.focus();
  await expect(page.locator('.nav-group').first().locator('.nav-drop')).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(page.locator('.nav-group').first().locator('.nav-drop a').first()).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#\/courses\/free$/);
  await expect(page.getByRole('heading', { name: /Free courses/ })).toBeVisible();
});

test('the landing page: hero, two entry points, course cards, cheat sheets, a public lesson, pricing and FAQ', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Become an AI engineer');
  await expect(page.getByRole('button', { name: 'Start free' }).first()).toBeVisible();
  await expect(page.getByRole('link', { name: /I'm new to coding/ })).toHaveAttribute('href', '#/item/python-for-ai');
  await expect(page.getByRole('link', { name: /I'm a developer/ })).toHaveAttribute('href', '#/item/ai-engineer');
  await expect(page.locator('#courses [data-item]').first()).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Quick revision for the night before' })).toBeVisible();
  const lesson = page.locator('.try-free');
  await expect(lesson).toContainText('no sign-in needed');
  await lesson.getByRole('link', { name: 'Read it now' }).click();
  await expect(page.locator('.reader article h1')).toBeVisible();
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Start free, pay for what you need' })).toBeVisible();
  await expect(page.locator('.faq').first()).toBeVisible();
});

test('a free course: no buy buttons, readable after sign-in, and it never reaches the cart', async ({ page }) => {
  await page.goto('/#/courses/free');
  await expect(page.locator('[data-item]')).toHaveCount(1);
  await expect(page.locator('[data-item]').first()).toContainText('Free Course Demo');
  await expect(page.locator('[data-act="buy"][data-sku="item:fx-free"]')).toHaveCount(0);
  await page.goto('/#/item/fx-free');
  await expect(page.locator('.buy-card h3')).toHaveText('Free for signed-in learners');
  await expect(page.locator('.buy-card [data-act="buy"]')).toHaveCount(0);
  await expect(page.getByText('Deep dive').first()).toBeVisible();
  await expect(page.locator('.pill.lvl-beginner').first()).toBeVisible();
  await page.evaluate(() => localStorage.setItem('dailyai_cart', JSON.stringify(['item:fx-free', 'item:fx-course'])));
  await page.reload();
  await expect(page.getByRole('button', { name: /Open cart, 1 items/ })).toBeVisible(); // the free course was dropped from the old cart
  await page.getByRole('link', { name: 'Start free' }).first().click();
  await signIn(page, 'free-e2e@e2e.local', 'E2E Learner', { open: false });
  await expect(page.locator('.reader article')).toContainText('This lesson is in a free course.');
  await expect(page.locator('.reader article .pill', { hasText: 'Beginner' })).toBeVisible();
});

test('a shared module is labelled "Also in" and opens the same lesson in both courses', async ({ page }) => {
  await page.goto('/#/item/fx-shared');
  const shared = page.locator('details.module', { hasText: 'Going deeper (shared)' });
  await expect(shared.locator('.mod-meta')).toContainText('Also in Course Structure Demo');
  await expect(page.locator('details.module', { hasText: 'Own module' }).locator('.mod-meta')).not.toContainText('Also in');
  await page.goto('/#/item/fx-course');
  await expect(page.getByText(/Also in/)).toHaveCount(0);
});

test('a placement quiz tells the learner which module to start from and completes nothing else', async ({ page }) => {
  await page.goto('/#/item/fx-placement');
  await expect(page.getByRole('link', { name: 'Take the level check' })).toBeVisible();
  await page.getByRole('link', { name: 'Take the level check' }).click();
  await signIn(page, 'placement-e2e@e2e.local', 'E2E Learner', { open: false });
  await expect(page.getByText('This level check is optional')).toBeVisible();
  await page.getByLabel('right').nth(0).check();   // question about A: right
  await page.getByLabel('wrong').nth(1).check();   // question about B: wrong
  await page.getByLabel('right').nth(2).check();   // question about C: right
  await page.getByRole('button', { name: 'Submit answers' }).click();
  await expect(page.getByRole('heading', { name: 'Start from: Module B' })).toBeVisible();
  await page.getByRole('link', { name: 'Open that module' }).click();
  await expect(page).toHaveURL(/#\/read\/fx-placement\/lesson-b$/);
  await expect(page.getByText('This chapter is locked')).toBeVisible(); // this learner has not bought the course
  const done = await page.evaluate(async () => (await (await fetch('/api/items/fx-placement')).json()).done);
  expect(done).toEqual(['where-start']); // only the level check itself was recorded
});

test('roadmaps: the list, a path with a coming-soon step, and progress when signed in', async ({ page }) => {
  await page.goto('/#/roadmaps');
  await expect(page.getByRole('heading', { name: /Roadmaps/ })).toBeVisible();
  await expect(page.locator('.hub-card')).toHaveCount(2);
  await page.getByRole('link', { name: /Coming-soon path/ }).click();
  await expect(page.locator('.rm-step')).toHaveCount(1);
  await expect(page.locator('.rm-step').first()).toContainText('Coming soon');
  await page.goto('/#/roadmaps/fixture-path');
  await expect(page.locator('.rm-step')).toHaveCount(5);
  await expect(page.locator('.rm-step').first()).toContainText('Free Course Demo');
  await page.getByRole('link', { name: 'Free Course Demo' }).click();
  await expect(page).toHaveURL(/#\/item\/fx-free$/);
  await page.goto('/#/roadmaps/fixture-path');
  await signIn(page, 'roadmap-e2e@e2e.local');
  await page.goto('/#/read/fx-free/free-hello');
  await page.getByRole('button', { name: 'Mark as complete' }).click();
  await page.goto('/#/roadmaps/fixture-path');
  await expect(page.locator('.rm-step').first()).toContainText('1/2 lessons done');
  await page.goto('/#/roadmaps/nope');
  await expect(page.getByText('Page not found')).toBeVisible();
});

test('signed-in home: continue learning, recommended next step, flashcards and DSA', async ({ page }) => {
  await page.goto('/');
  await signIn(page, 'home-e2e@e2e.local', 'Home Learner');
  await page.goto('/#/read/fx-free/free-hello');
  await expect(page.locator('.reader article h1')).toHaveText('Hello free course');
  await page.goto('/#/');
  await expect(page.getByRole('heading', { name: 'Welcome back, Home' })).toBeVisible();
  const resume = page.locator('.resume');
  await expect(resume).toContainText('Continue learning');
  await expect(resume).toContainText('Free Course Demo');
  await expect(page.getByText('Recommended next step')).toBeVisible();
  const main = page.locator('main');
  await expect(main.getByText('Interview flashcards')).toBeVisible();
  await expect(main.getByText('DSA practice')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Your courses' })).toBeVisible();
});

test('bookmarks: saved lessons are grouped by course and can be removed', async ({ page }) => {
  await page.goto('/');
  await signIn(page, 'bookmarks-e2e@e2e.local');
  await page.goto('/#/read/fx-free/free-hello');
  await page.getByRole('button', { name: /Bookmark/ }).click();
  await expect(page.getByRole('button', { name: /Bookmarked/ })).toBeVisible();
  await page.goto('/#/bookmarks');
  const card = page.locator('.card', { hasText: 'Free Course Demo' });
  await expect(card).toContainText('Hello free course');
  await card.getByRole('button', { name: /Remove bookmark/ }).click();
  await expect(page.getByText('No bookmarks yet')).toBeVisible();
});

test('notes live on their own page, apart from bookmarks', async ({ page }) => {
  await page.goto('/');
  await signIn(page, 'notes-e2e@e2e.local');
  await page.goto('/#/read/fx-free/free-hello');
  await page.getByRole('button', { name: 'Add note' }).click();
  await page.getByLabel(/Private note/).fill('Remember the hello world idea');
  await page.getByRole('button', { name: 'Save note' }).click();
  await expect(page.getByText('Remember the hello world idea').first()).toBeVisible();

  await page.goto('/#/bookmarks');
  await expect(page.getByText('No bookmarks yet')).toBeVisible();
  await expect(page.getByText('Remember the hello world idea')).toHaveCount(0);

  await page.goto('/#/notes');
  const card = page.locator('.card', { hasText: 'Free Course Demo' });
  await expect(card).toContainText('Remember the hello world idea');
  page.once('dialog', (d) => d.accept());
  await card.getByRole('button', { name: /Delete note/ }).click();
  await expect(page.getByText('No notes yet')).toBeVisible();
});

test('cheat sheets still open from the top bar and a sheet can be read', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Cheat Sheets' }).first().click();
  await expect(page.getByRole('heading', { name: /Cheat Sheets/ })).toBeVisible();
  await expect(page.locator('[data-item]').first()).toBeVisible();
  await page.getByRole('link', { name: 'RAG', exact: true }).first().click();
  await expect(page.getByRole('heading', { name: 'RAG', exact: true })).toBeVisible();
  await page.getByRole('link', { name: /Sign in to read free|Read now/ }).first().click();
  await signIn(page, 'sheets-e2e@e2e.local', 'E2E Learner', { open: false });
  await expect(page.locator('.reader article h1')).toBeVisible();
});

test('an old link to an archived course lands on the course that replaced it', async ({ page }) => {
  await page.goto('/#/item/mcp');
  await expect(page).toHaveURL(/#\/item\/agentic-ai-engineer$/);
  await expect(page.getByRole('heading', { name: 'Agentic AI Engineer' })).toBeVisible();
  const res = await page.request.get('/item/python-for-beginners', { maxRedirects: 0 });
  expect(res.status()).toBe(200); // python-for-ai is not in the fixtures, so there is nothing to redirect to
  const moved = await page.request.get('/read/google-adk-agents/x', { maxRedirects: 0 });
  expect(moved.status()).toBe(301);
  expect(moved.headers().location).toBe('/item/agentic-ai-engineer');
  await page.goto('/#/explore');
  await expect(page).toHaveURL(/#\/section\/cheatsheets$/);
  await page.goto('/#/programs');
  await expect(page).toHaveURL(/#\/courses$/);
});
