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

test('roadmaps list: role, audience, weeks, stages and topics on each card', async ({ page }) => {
  await page.goto('/#/roadmaps');
  await expect(page.locator('.hub-card')).toHaveCount(2);
  const card = page.locator('.hub-card', { hasText: 'Fixture path' });
  await expect(card).toContainText('AI Engineer');
  await expect(card).toContainText('Tests');
  await expect(card).toContainText('About 4 weeks · 2 stages · 8 topics');
  await expect(page.locator('.hub-card', { hasText: 'Second path' })).toContainText('Role-neutral');
});

test('a roadmap page: numbered stages, collapsed groups with counts, a sticky stage map, and sign-in to tick', async ({ page }) => {
  await page.goto('/#/roadmaps/fixture-path');
  await expect(page.locator('main h1')).toHaveText('Fixture path');
  await expect(page.locator('.rmx-stage')).toHaveCount(2);
  await expect(page.locator('.rmx-num')).toHaveText(['1', '2']);
  await expect(page.locator('.rmx-stage').first()).toContainText('Get started with the fixture material.');
  await expect(page.locator('.rmx-milestone').first()).toContainText('Build the PDF project');
  // groups start collapsed and show their count
  const group = page.locator('.rmx-group', { hasText: 'Starting out' });
  await expect(group).not.toHaveAttribute('open', '');
  await expect(group.locator('.rmx-count')).toHaveText('0/3');
  await expect(group.locator('.rmx-topic').first()).toBeHidden();
  await group.locator('summary').click();
  await expect(group.locator('.rmx-topic')).toHaveCount(3);
  const welcome = group.locator('.rmx-topic', { hasText: 'Welcome to the course' });
  await expect(welcome).toContainText('Beginner');
  await expect(welcome).toContainText('10 min');
  await expect(welcome.getByRole('link', { name: /Lesson.*Welcome/ })).toHaveAttribute('href', '#/read/fx-course/welcome');
  await expect(group.locator('.rmx-topic', { hasText: 'Setting up' })).toContainText('Material coming soon');
  // optional topics are badged
  await page.locator('.rmx-group', { hasText: 'Extras' }).locator('summary').click();
  await expect(page.locator('.rmx-topic', { hasText: 'Deep dive' }).getByText('Optional', { exact: true })).toBeVisible();
  // the mini-map jumps to a stage
  await page.getByRole('button', { name: /2.*Going deeper/ }).click();
  await expect(page.locator('#rmx-stage-2 h2')).toBeFocused();
  // ticking while signed out asks for sign-in and leaves the box unchecked (the keyboard works even while the sticky header covers the box)
  await welcome.getByLabel(/Mark as done/).focus();
  await page.keyboard.press('Space');
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(welcome.getByLabel(/Mark as done/)).not.toBeChecked();
  await expect(page.getByText('Sign in to track progress')).toBeVisible();
});

test('topic progress: tick, counts update and survive a reload, lessons finish a topic, Continue and Follow work', async ({ page }) => {
  await page.goto('/#/roadmaps/fixture-path');
  await signIn(page, 'roadmap-learner@e2e.local');
  await page.goto('/#/roadmaps/fixture-path');
  const group = page.locator('.rmx-group', { hasText: 'Starting out' });
  await group.locator('summary').click();
  await expect(page.getByRole('link', { name: /^Start: Welcome to the course/ })).toHaveAttribute('href', '#/read/fx-course/welcome');
  await group.locator('.rmx-topic', { hasText: 'Setting up' }).getByLabel(/Mark as done/).check({ force: true });
  await expect(group.locator('.rmx-count')).toHaveText('1/3');
  await expect(group).toHaveAttribute('open', ''); // the group stays open while ticking
  await page.reload();
  await expect(page.locator('.rmx-group', { hasText: 'Starting out' }).locator('.rmx-count')).toHaveText('1/3');
  await expect(page.locator('main')).toContainText('1 of 8 topics done');

  // finishing the linked lesson completes the topic, and its box is locked
  await page.goto('/#/read/fx-course/welcome');
  await page.getByRole('button', { name: 'Mark as complete' }).click();
  await page.goto('/#/roadmaps/fixture-path');
  await page.locator('.rmx-group', { hasText: 'Starting out' }).locator('summary').click();
  const welcome = page.locator('.rmx-topic', { hasText: 'Welcome to the course' });
  await expect(welcome.getByRole('checkbox')).toBeChecked();
  await expect(welcome.getByRole('checkbox')).toBeDisabled();
  await expect(page.getByRole('link', { name: /^Continue: Hello, free course/ })).toHaveAttribute('href', '#/read/fx-free/free-hello');

  // follow, then the home page recommends the next topic
  await page.getByRole('button', { name: 'Follow this roadmap' }).click();
  await expect(page.getByRole('button', { name: /Following this roadmap/ })).toBeVisible();
  await page.goto('/#/');
  await expect(page.getByText('Recommended next')).toBeVisible();
  await expect(page.locator('.home-tiles').getByRole('link', { name: 'Hello, free course' }).first()).toBeVisible();
});

test('a topic page: summary, material, related cheat sheets and DSA, the roadmaps it is in, and previous and next', async ({ page }) => {
  await page.goto('/#/roadmaps/fixture-path/t-principles');
  await expect(page.locator('main h1')).toHaveText('First principles');
  await expect(page.getByText('Related cheat sheets')).toBeVisible();
  await expect(page.locator('.card', { hasText: 'Related cheat sheets' }).getByRole('link', { name: 'RAG' })).toBeVisible();
  const also = page.locator('.card', { hasText: 'Also in these roadmaps' });
  await expect(also).toContainText('Fixture path');
  await expect(also).toContainText('Second path');
  await page.getByRole('link', { name: /Deep dive: internals/ }).click();
  await expect(page).toHaveURL(/#\/roadmaps\/fixture-path\/t-deep$/);
  await page.goto('/#/roadmaps/fixture-path/t-project');
  await expect(page.getByText('Related DSA problems')).toBeVisible();
  await expect(page.getByRole('link', { name: 'All practice problems for this role →' })).toHaveAttribute('href', '#/dsa/roles/ai-engineer');
  await page.goto('/#/roadmaps/fixture-path/t-later');
  await expect(page.getByText('Material coming soon.')).toBeVisible();
  await page.getByRole('button', { name: 'Notify me' }).click();
  await signIn(page, 'topic-notify@e2e.local', 'E2E Learner', { open: false });
  await expect(page.getByRole('button', { name: /We will notify you/ })).toBeVisible();
  await page.goto('/#/roadmaps/fixture-path/nope');
  await expect(page.getByText('Page not found')).toBeVisible();
});

test('old roadmap ids redirect to the new roadmap', async ({ page }) => {
  await page.goto('/#/roadmaps/old-fixture-path');
  await expect(page.locator('main h1')).toHaveText('Fixture path');
  await expect(page).toHaveURL(/#\/roadmaps\/fixture-path$/);
});

for (const width of [360, 390]) {
  test(`roadmap pages fit ${width}px without sideways scrolling`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const route of ['/#/roadmaps', '/#/roadmaps/fixture-path', '/#/roadmaps/fixture-path/t-principles']) {
      await page.goto(route);
      await expect(page.locator('main h1').first()).toBeVisible();
      if (route.endsWith('fixture-path')) for (const d of await page.locator('.rmx-group summary').all()) await d.click();
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), route).toBeLessThanOrEqual(0);
    }
  });
}
