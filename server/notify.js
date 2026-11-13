// Outbound messaging. Providers are picked by env vars (see config.js); with no keys set,
// everything falls back to console logging so local development works out of the box.
//   SMS_PROVIDER=msg91|twilio     EMAIL_PROVIDER=resend     WHATSAPP_* for Cloud API reminders
const config = require('./config');
const { logger } = require('./logger');

const fail = (message) => Object.assign(new Error(message), { status: 502 });
const GENERIC = 'We could not send the message right now. Please try again shortly.';

async function call(url, { method = 'POST', headers = {}, body, form } = {}) {
  let res;
  try {
    res = await fetch(url, {
      method,
      headers: { ...(body ? { 'Content-Type': 'application/json' } : {}), ...headers },
      body: form ? new URLSearchParams(form) : body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(10_000),
    });
  } catch (err) {
    logger.error('messaging provider unreachable', { host: new URL(url).host, err: err.message });
    throw fail(GENERIC);
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    logger.error('messaging provider error', { host: new URL(url).host, status: res.status, body: JSON.stringify(data).slice(0, 300) });
    throw fail(GENERIC);
  }
  return data;
}

const smsReady = () =>
  (config.smsProvider === 'msg91' && config.msg91.authKey && config.msg91.otpTemplateId) ||
  (config.smsProvider === 'twilio' && config.twilio.accountSid && config.twilio.authToken && config.twilio.from);
const emailReady = () => config.emailProvider === 'resend' && config.resend.apiKey && config.resend.from;
const whatsappReady = () => !!(config.whatsapp.token && config.whatsapp.phoneNumberId && config.whatsapp.reminderTemplate);

function providerStatus() {
  return { sms: smsReady() ? config.smsProvider : 'console', email: emailReady() ? config.emailProvider : 'console', whatsapp: whatsappReady() };
}

async function sendSms(phone, text, { otp } = {}) {
  if (!smsReady()) return logger.info('sms (console fallback)', { to: phone, text });
  if (config.smsProvider === 'msg91') {
    // MSG91 OTP API: the DLT-approved template carries the ##OTP## variable.
    if (!otp) throw fail('MSG91 is only configured for OTP messages.');
    const q = new URLSearchParams({ template_id: config.msg91.otpTemplateId, mobile: phone.replace(/\D/g, ''), otp });
    const r = await call(`https://control.msg91.com/api/v5/otp?${q}`, { headers: { authkey: config.msg91.authKey } });
    if (r.type && r.type !== 'success') { logger.error('msg91 rejected message', { message: r.message }); throw fail(GENERIC); }
    return;
  }
  const { accountSid, authToken, from } = config.twilio;
  await call(`https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`, {
    headers: { Authorization: 'Basic ' + Buffer.from(`${accountSid}:${authToken}`).toString('base64') },
    form: { To: phone, From: from, Body: text },
  });
}

async function sendEmail(to, subject, text) {
  if (!to) return;
  if (!emailReady()) return logger.info('email (console fallback)', { to, subject, text });
  await call('https://api.resend.com/emails', {
    headers: { Authorization: `Bearer ${config.resend.apiKey}` },
    body: { from: config.resend.from, to: [to], subject, text },
  });
}

// WhatsApp Cloud API. Business-initiated messages must use an approved template with 4 body variables.
async function sendWhatsApp(phone, params) {
  if (!whatsappReady()) return false;
  const { token, phoneNumberId, reminderTemplate, templateLang } = config.whatsapp;
  await call(`https://graph.facebook.com/v20.0/${phoneNumberId}/messages`, {
    headers: { Authorization: `Bearer ${token}` },
    body: {
      messaging_product: 'whatsapp',
      to: phone.replace(/\D/g, ''),
      type: 'template',
      template: {
        name: reminderTemplate,
        language: { code: templateLang },
        components: [{ type: 'body', parameters: params.map((text) => ({ type: 'text', text: String(text).slice(0, 200) })) }],
      },
    },
  });
  return true;
}

async function sendOtp(identifier, channel, code) {
  const text = `Your ${config.brand} verification code is ${code}. It expires in 10 minutes.`;
  if (channel === 'phone') return sendSms(identifier, text, { otp: code });
  return sendEmail(identifier, `Your ${config.brand} login code`, text);
}

// ------------------------------------------------------------------ email templates
const ist = (ts) =>
  new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true }).format(ts) + ' IST';
const rupees = (n) => (n < 0 ? '-' : '') + 'Rs. ' + Math.abs(n).toLocaleString('en-IN');
const hello = (user) => `Hi ${user?.name || 'there'},`;
const sign = `\n\n- Team ${config.brand}\n${config.siteUrl}`;

function notifyUser(user, subject, text) {
  if (!user?.email) return Promise.resolve();
  return sendEmail(user.email, subject, text).catch((err) => logger.error('email failed', { to: user.email, subject, err: err.message }));
}

const mail = {
  receipt(user, order, lines) {
    const rows = lines.map((l) => `  ${l.title}: ${rupees(l.price)}`).join('\n');
    const disc = order.discount ? `\n  Discount${order.coupon ? ` (${order.coupon})` : ''}: -${rupees(order.discount)}` : '';
    return notifyUser(user, `Your ${config.brand} receipt - order #${order.id}`,
      `${hello(user)}\n\nThank you for your purchase. Your access is now unlocked.\n\nOrder #${order.id}\n${rows}${disc}\n  Total paid: ${rupees(order.total)}\n\nYou can download the invoice from My Learning: ${config.siteUrl}/#/dashboard${sign}`);
  },
  bookingConfirmed(user, booking, call) {
    const link = booking.meeting_link ? `Meeting link: ${booking.meeting_link}` : 'We will send the meeting link before the call. It will also appear in My Learning.';
    return notifyUser(user, `Your ${config.brand} session is booked`,
      `${hello(user)}\n\nYour "${call?.title || 'session'}" is confirmed for ${ist(booking.slot_start)}.\n${link}\n\nAdd it to your calendar: ${config.siteUrl}/api/bookings/${booking.id}/ics\nManage it: ${config.siteUrl}/#/dashboard${sign}`);
  },
  bookingCancelled(user, booking, call) {
    return notifyUser(user, `Your ${config.brand} session was cancelled`,
      `${hello(user)}\n\nYour "${call?.title || 'session'}" on ${ist(booking.slot_start)} has been cancelled. Your session credit is back in My Learning, so you can pick a new slot any time: ${config.siteUrl}/#/dashboard${sign}`);
  },
  meetingLink(user, booking, call) {
    return notifyUser(user, `Meeting link for your ${config.brand} session`,
      `${hello(user)}\n\nHere is the meeting link for your "${call?.title || 'session'}" on ${ist(booking.slot_start)}:\n${booking.meeting_link}${sign}`);
  },
  reminder(user, booking, call, label) {
    const link = booking.meeting_link ? `Meeting link: ${booking.meeting_link}` : 'The meeting link will be shared shortly.';
    return notifyUser(user, `Reminder: your ${config.brand} session is ${label}`,
      `${hello(user)}\n\nYour "${call?.title || 'session'}" starts ${label}, at ${ist(booking.slot_start)}.\n${link}${sign}`);
  },
  contactToOwner(msg) {
    return sendEmail(config.contact.email, `New contact message from ${msg.name}`,
      `From: ${msg.name} <${msg.email || '-'}> ${msg.phone || ''}\n\n${msg.message}`).catch((err) => logger.error('email failed', { err: err.message }));
  },
  contactReply(msg, reply) {
    return sendEmail(msg.email, `Re: your message to ${config.brand}`, `Hi ${msg.name},\n\n${reply}\n\n---\nYour message:\n${msg.message}${sign}`);
  },
  welcomeSubscriber(email) {
    return sendEmail(email, `You're subscribed to ${config.brand}`, `Thanks for subscribing. We'll send occasional GenAI interview tips and new-content alerts.${sign}`)
      .catch((err) => logger.error('email failed', { err: err.message }));
  },
};

module.exports = { sendOtp, sendEmail, sendSms, sendWhatsApp, mail, providerStatus, ist };
