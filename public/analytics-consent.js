(() => {
  const measurementId = 'G-XNSDBDFR17';
  const pixelId = '1188539403569182';
  const storageKey = 'cbox-analytics-consent';
  const consentDuration = 180 * 24 * 60 * 60 * 1000;
  let analyticsInitialized = false;
  let analyticsConfigured = false;
  let pixelInitialized = false;
  let clarityInitialized = false;
  let consent = null;

  const readConsent = () => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(storageKey) || 'null');
      if (saved && saved.expiresAt > Date.now() && ['accepted', 'rejected'].includes(saved.value)) {
        return saved.value;
      }
      window.localStorage.removeItem(storageKey);
    } catch (error) {
      console.warn('Não foi possível ler a preferência de cookies.', error);
    }
    return null;
  };

  const saveConsent = (value) => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify({
        value,
        expiresAt: Date.now() + consentDuration,
      }));
    } catch (error) {
      console.warn('Não foi possível salvar a preferência de cookies.', error);
    }
  };

  const clearTrackingCookies = () => {
    const trackingCookies = document.cookie.split(';')
      .map((cookie) => cookie.trim().split('=')[0])
      .filter((name) => /^_ga(?:_|$)|^_gid$|^_gat(?:_|$)|^_fbp$|^_fbc$|^_clck$|^_clsk$/.test(name));
    const hostname = window.location.hostname;
    const domains = [hostname, `.${hostname}`];

    if (hostname.startsWith('www.')) {
      const rootDomain = hostname.slice(4);
      domains.push(rootDomain, `.${rootDomain}`);
    }

    for (const name of trackingCookies) {
      document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax`;
      for (const domain of domains) {
        document.cookie = `${name}=; Max-Age=0; Path=/; Domain=${domain}; SameSite=Lax`;
      }
    }
  };

  const trackMetaEvent = (eventName) => {
    if (consent === 'accepted' && pixelInitialized) {
      window.fbq('track', eventName);
    }
  };

  const setTrackingConsent = (value) => {
    consent = value;
    if (value !== 'accepted') {
      if (analyticsInitialized) {
        window.gtag('consent', 'update', { analytics_storage: 'denied' });
      }
      if (pixelInitialized) {
        window.fbq('consent', 'revoke');
      }
      if (clarityInitialized && typeof window.clarity === 'function') {
        window.clarity('consent', false);
      }
      if (value === 'rejected' || analyticsInitialized || pixelInitialized || clarityInitialized) {
        clearTrackingCookies();
      }
      return;
    }

    if (!analyticsInitialized) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function gtag() {
        window.dataLayer.push(arguments);
      };
      window.gtag('consent', 'default', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      });

      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
      document.head.appendChild(script);

      window.gtag('js', new Date());
      analyticsInitialized = true;
    }

    window.gtag('consent', 'update', { analytics_storage: 'granted' });
    if (!analyticsConfigured) {
      window.gtag('config', measurementId, { send_page_view: false });
      analyticsConfigured = true;
    }
    window.gtag('event', 'page_view');

    if (!pixelInitialized) {
      window.fbq = function fbq() {
        window.fbq.callMethod
          ? window.fbq.callMethod.apply(window.fbq, arguments)
          : window.fbq.queue.push(arguments);
      };
      if (!window._fbq) window._fbq = window.fbq;
      window.fbq.push = window.fbq;
      window.fbq.loaded = true;
      window.fbq.version = '2.0';
      window.fbq.queue = [];
      window.fbq('init', pixelId);

      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://connect.facebook.net/en_US/fbevents.js';
      document.head.appendChild(script);
      pixelInitialized = true;
    } else {
      window.fbq('consent', 'grant');
    }
    trackMetaEvent('PageView');

    if (!clarityInitialized) {
      window.clarity = window.clarity || function clarity() {
        (window.clarity.q = window.clarity.q || []).push(arguments);
      };

      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://www.clarity.ms/tag/100wid86seu';
      document.head.appendChild(script);
      clarityInitialized = true;
    }
    if (typeof window.clarity === 'function') {
      window.clarity('consent', true);
    }
  };

  const style = document.createElement('style');
  style.textContent = `
    #cbox-cookie-panel {
      position: fixed;
      z-index: 10000;
      inset: auto 0 0;
      padding: 1rem max(1rem, env(safe-area-inset-right)) max(1rem, env(safe-area-inset-bottom)) max(1rem, env(safe-area-inset-left));
      background: #fff;
      color: #141b21;
      border-top: 3px solid #e12411;
      box-shadow: 0 -8px 28px rgb(20 27 33 / 18%);
      font: 14px/1.5 Arial, sans-serif;
    }
    #cbox-cookie-panel[hidden],
    #cbox-cookie-settings[hidden] {
      display: none;
    }
    #cbox-cookie-content {
      max-width: 1100px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem 2rem;
    }
    #cbox-cookie-copy {
      max-width: 720px;
    }
    #cbox-cookie-copy p {
      margin: 0.25rem 0 0;
      color: #475569;
    }
    #cbox-cookie-copy a {
      color: #c01d0c;
      font-weight: 600;
    }
    #cbox-cookie-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
    #cbox-cookie-actions button,
    #cbox-cookie-settings {
      min-height: 42px;
      padding: 0.6rem 1rem;
      border: 1px solid #141b21;
      border-radius: 4px;
      background: #fff;
      color: #141b21;
      cursor: pointer;
      font: inherit;
      font-weight: 700;
    }
    #cbox-cookie-actions #cbox-cookie-accept {
      border-color: #e12411;
      background: #e12411;
      color: #fff;
    }
    #cbox-cookie-actions #cbox-cookie-reject {
      border-color: #e12411;
      background: #e12411;
      color: #fff;
    }
    #cbox-cookie-actions button:focus-visible,
    #cbox-cookie-settings:focus-visible {
      outline: 3px solid #141b21;
      outline-offset: 3px;
    }
    #cbox-cookie-settings {
      position: fixed;
      z-index: 9999;
      left: max(1rem, env(safe-area-inset-left));
      bottom: max(1rem, env(safe-area-inset-bottom));
      border-color: #141b21;
      background: #141b21;
      color: #fff;
      box-shadow: 0 2px 10px rgb(20 27 33 / 24%);
    }
    @media (max-width: 700px) {
      #cbox-cookie-content {
        align-items: stretch;
        flex-direction: column;
      }
      #cbox-cookie-actions {
        display: grid;
        grid-template-columns: 1fr 1fr;
      }
      #cbox-cookie-actions button {
        padding-inline: 0.5rem;
      }
    }
  `;
  document.head.appendChild(style);

  const panel = document.createElement('section');
  panel.id = 'cbox-cookie-panel';
  panel.setAttribute('aria-labelledby', 'cbox-cookie-title');
  panel.setAttribute('aria-describedby', 'cbox-cookie-description');
  panel.innerHTML = `
    <div id="cbox-cookie-content">
      <div id="cbox-cookie-copy">
        <strong id="cbox-cookie-title">Sua privacidade importa</strong>
        <p id="cbox-cookie-description">
          Ao aceitar, você permite cookies de análise do Google Analytics e do Microsoft Clarity, além de cookies de análise e publicidade do Meta Pixel (Meta Platforms).
          O Clarity usa mapas de calor e gravações de sessão para entender como o site é usado e ajudar a melhorá-lo. Se recusar, os três serão bloqueados.
          Consulte a <a href="/politica-de-privacidade.html#cookies">Política de Privacidade</a>.
        </p>
      </div>
      <div id="cbox-cookie-actions">
        <button id="cbox-cookie-reject" type="button">Recusar análise</button>
        <button id="cbox-cookie-accept" type="button">Aceitar análise</button>
      </div>
    </div>
  `;
  document.body.appendChild(panel);

  const settings = document.createElement('button');
  settings.id = 'cbox-cookie-settings';
  settings.type = 'button';
  settings.textContent = 'Preferências de cookies';
  settings.setAttribute('aria-controls', panel.id);
  settings.setAttribute('aria-expanded', 'false');
  document.body.appendChild(settings);

  consent = readConsent();
  panel.hidden = consent !== null;
  settings.hidden = consent === null;
  setTrackingConsent(consent);

  const closePanel = () => {
    panel.hidden = true;
    settings.hidden = false;
    settings.setAttribute('aria-expanded', 'false');
  };

  const chooseConsent = (value) => {
    consent = value;
    saveConsent(value);
    setTrackingConsent(value);
    closePanel();
  };

  document.getElementById('cbox-cookie-accept').addEventListener('click', () => chooseConsent('accepted'));
  document.getElementById('cbox-cookie-reject').addEventListener('click', () => chooseConsent('rejected'));
  settings.addEventListener('click', () => {
    panel.hidden = false;
    settings.hidden = true;
    settings.setAttribute('aria-expanded', 'true');
    document.getElementById('cbox-cookie-accept').focus();
  });

  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest('a[href]');
    if (link && new URL(link.href, window.location.href).hostname === 'wa.me') {
      trackMetaEvent('Contact');
    }
  });

  document.addEventListener('cbox:quote-submitted', () => trackMetaEvent('Lead'));
})();
