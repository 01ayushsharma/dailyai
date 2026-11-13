const { test, expect } = require('@playwright/test');

// Runs against the second e2e server (PAYMENT_MODE=razorpay, gateway API faked). The Checkout script is replaced
// by a stub that behaves like Razorpay Checkout: it can succeed (with a real HMAC signature), fail, or be dismissed.
test.use({ baseURL: 'http://localhost:3101' });

const CHECKOUT_STUB = `
window.Razorpay = function (opts) {
  const handlers = {};
  this.on = (ev, fn) => { handlers[ev] = fn; };
  this.open = async () => {
    const mode = window.__rzMode || 'success';
    window.__rzOpts = opts;
    if (mode === 'dismiss') return opts.modal.ondismiss();
    if (mode === 'fail') return handlers['payment.failed']({ error: { description: 'Card declined (test)' } });
    const paymentId = 'pay_test_' + Date.now();
    const key = await crypto.subtle.importKey('raw', new TextEncoder().encode('e2e_secret'), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
    const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(opts.order_id + '|' + paymentId));
    const hex = [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, '0')).join('');
    opts.handler({ razorpay_order_id: opts.order_id, razorpay_payment_id: paymentId, razorpay_signature: window.__rzBadSig ? 'deadbeef' : hex });
  };
};`;

test('Razorpay checkout: dismissed, failed, tampered and successful payments', async ({ page }) => {
  await page.route('https://checkout.razorpay.com/v1/checkout.js', (route) => route.fulfill({ contentType: 'application/javascript', body: CHECKOUT_STUB }));

  await page.goto('/#/item/hb-agentic');
  await page.getByRole('button', { name: 'Buy now' }).click();
  await page.getByRole('button', { name: 'Sign in to checkout' }).click();
  await page.getByRole('button', { name: 'Email' }).click();
  await page.getByLabel('Email address').fill('rzp@e2e.local');
  await page.getByRole('button', { name: 'Send code' }).click();
  await page.getByRole('button', { name: 'fill it' }).click();
  await page.getByRole('button', { name: /Verify/ }).click();
  await page.getByPlaceholder('Your name').fill('Rzp Buyer');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Pay securely' }).click();

  await expect(page.getByText("You will pay on Razorpay's secure window")).toBeVisible();
  await expect(page.getByText('Demo mode')).toHaveCount(0);

  // 1. user closes the payment window
  await page.evaluate(() => { window.__rzMode = 'dismiss'; });
  await page.getByRole('button', { name: /^Pay ₹299/ }).click();
  await expect(page.getByText('Payment was not completed. Your cart is saved')).toBeVisible();

  // 2. the gateway reports a failure
  await page.evaluate(() => { window.__rzMode = 'fail'; });
  await page.getByRole('button', { name: 'Try again' }).click();
  await expect(page.getByText('Card declined (test)')).toBeVisible();

  // 3. the payment signature is tampered with: the server refuses and access is not granted
  await page.evaluate(() => { window.__rzMode = 'success'; window.__rzBadSig = true; });
  await page.getByRole('button', { name: 'Try again' }).click();
  await expect(page.getByText(/could not verify this payment/)).toBeVisible();
  expect(await page.evaluate(() => window.__rzOpts.key)).toBe('rzp_test_e2e');
  expect(await page.evaluate(() => window.__rzOpts.amount)).toBe(29900);
  const me = await (await page.request.get('/api/me')).json();
  expect(me.user.entitlements).toHaveLength(0);

  // 4. a valid signature unlocks the handbook
  await page.evaluate(() => { window.__rzBadSig = false; });
  await page.getByRole('button', { name: 'Try again' }).click();
  await expect(page.getByRole('heading', { name: 'Payment successful!' })).toBeVisible();
  const after = await (await page.request.get('/api/me')).json();
  expect(after.user.entitlements.some((e) => e.target === 'hb-agentic')).toBe(true);
});
