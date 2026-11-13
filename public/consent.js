// Cookie-consent banner. Analytics and ad tags are only loaded after the visitor accepts.
import { $, html, state } from './lib.js';

const KEY = 'dailyai_consent'; // 'all' | 'essential'
const get = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const set = (v) => { try { localStorage.setItem(KEY, v); } catch { /* storage unavailable */ } };

const configured = (a) => !!(a && (a.plausibleDomain || a.ga4Id || a.linkedinPartnerId));
let loaded = false;

function addScript(src, attrs = {}) {
  const s = document.createElement('script');
  s.src = src; s.async = true;
  for (const [k, v] of Object.entries(attrs)) s.setAttribute(k, v);
  document.head.appendChild(s);
}

function loadAnalytics(a) {
  if (loaded) return;
  loaded = true;
  if (a.plausibleDomain) addScript('https://plausible.io/js/script.js', { 'data-domain': a.plausibleDomain, defer: '' });
  if (a.ga4Id) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', a.ga4Id, { anonymize_ip: true });
    addScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(a.ga4Id)}`);
  }
  if (a.linkedinPartnerId) {
    window._linkedin_data_partner_ids = [a.linkedinPartnerId];
    addScript('https://snap.licdn.com/li.lms-analytics/insight.min.js');
  }
}

function showBanner(a) {
  $('#consent').innerHTML = html`
    <div class="consent" role="dialog" aria-label="Cookie preferences">
      <p>We use cookies for sign-in (always on) and, with your OK, to measure traffic and marketing campaigns.
        See our <a href="#/legal/privacy">Privacy Policy</a>.</p>
      <div class="row">
        <button class="btn sm" data-consent="essential">Essential only</button>
        <button class="btn sm primary" data-consent="all">Accept all</button>
      </div>
    </div>`.s;
  $('#consent').onclick = (e) => {
    const b = e.target.closest('[data-consent]');
    if (!b) return;
    set(b.dataset.consent);
    $('#consent').replaceChildren();
    if (b.dataset.consent === 'all') loadAnalytics(a);
  };
}

export function initConsent() {
  const a = state.catalog.analytics;
  if (!configured(a)) return;
  const choice = get();
  if (choice === 'all') loadAnalytics(a);
  else if (!choice) showBanner(a);
}

// Lets visitors change their mind from the footer.
export function reopenConsent() {
  const a = state.catalog.analytics;
  if (configured(a)) showBanner(a);
}
export const consentConfigured = () => configured(state.catalog.analytics);
