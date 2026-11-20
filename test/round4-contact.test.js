// Round 4, step 4: placeholder contact details are hidden and reported.
const test = require('node:test');
const assert = require('node:assert/strict');
const { start } = require('./helpers');
const config = require('../server/config');

const real = { email: 'support@acme-learning.in', whatsapp: '919812345678', whatsappDisplay: '+91 98123 45678' };

test('values copied from .env.example are recognised as placeholders; real-looking ones are not', () => {
  assert.deepEqual(config.contactPlaceholders({ email: 'hello@dailyai.example', whatsapp: '919999999999', whatsappDisplay: '+91 99999 99999' }), ['CONTACT_EMAIL', 'CONTACT_WHATSAPP', 'CONTACT_WHATSAPP_DISPLAY']);
  assert.deepEqual(config.contactPlaceholders(real), []);
  assert.deepEqual(config.contactPlaceholders({ ...real, email: 'me@example.org' }), ['CONTACT_EMAIL'], 'an example domain is a placeholder');
  assert.deepEqual(config.contactPlaceholders({ ...real, whatsapp: '', whatsappDisplay: '' }), ['CONTACT_WHATSAPP', 'CONTACT_WHATSAPP_DISPLAY'], 'empty counts too');
  assert.deepEqual(config.contactPlaceholders({ ...real, whatsapp: '919111111111' }), ['CONTACT_WHATSAPP'], 'a number of repeated digits');
});

test('only real values reach the browser; a placeholder becomes null', () => {
  assert.deepEqual(config.publicContact(real), real);
  assert.deepEqual(config.publicContact({ email: 'hello@dailyai.example', whatsapp: '919999999999', whatsappDisplay: '+91 99999 99999' }), { email: null, whatsapp: null, whatsappDisplay: null });
  assert.deepEqual(config.publicContact({ ...real, whatsappDisplay: '+91 99999 99999' }), { ...real, whatsappDisplay: '+919812345678' }, 'a real number with a placeholder display text still shows something real');
});

test('the startup warnings name the placeholder settings', () => {
  const base = {
    isProd: false, host: '127.0.0.1', port: 3000, siteUrl: 'http://localhost:3000', showDevOtp: true, paymentMode: 'mock',
    adminEmails: ['owner@realcompany.in'], dbFile: '/x/data/db', backup: { dir: '/x/backups' }, rateLimit: { authRequestPerIp: 10, authVerifyPerIp: 30, apiPerIp: 300 },
  };
  assert.deepEqual(config.configWarnings({ ...base, contact: real }), []);
  const w = config.configWarnings({ ...base, contact: { email: 'hello@dailyai.example', whatsapp: '919999999999', whatsappDisplay: '+91 99999 99999' } });
  assert.equal(w.length, 1);
  assert.match(w[0], /CONTACT_EMAIL, CONTACT_WHATSAPP, CONTACT_WHATSAPP_DISPLAY still have their placeholder value from \.env\.example/);
  assert.match(w[0], /hides the matching contact links/);
  assert.match(config.configWarnings({ ...base, contact: { ...real, email: 'hello@dailyai.example' } })[0], /^CONTACT_EMAIL still has its placeholder/);
});

test('the catalog hides placeholder contacts and the admin summary lists them', async () => {
  const srv = await start();
  try {
    const catalog = (await srv.client().get('/api/catalog')).json;
    assert.deepEqual(catalog.contact, { email: null, whatsapp: null, whatsappDisplay: null });
    const admin = srv.client();
    await admin.login('admin@test.local');
    assert.deepEqual((await admin.get('/api/admin/summary')).json.placeholders, ['CONTACT_EMAIL', 'CONTACT_WHATSAPP', 'CONTACT_WHATSAPP_DISPLAY']);
    // the owner's own mailbox is still used for contact-form notifications
    assert.equal(config.contact.email, 'hello@dailyai.example');
    assert.equal((await srv.client().post('/api/contact', { name: 'A', email: 'a@example.com', message: 'Hello there' })).status, 200);
  } finally { await srv.close(); }
});
