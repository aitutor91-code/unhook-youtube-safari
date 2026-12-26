const DEFAULT_SETTINGS = {
  master: true,
  hideHomeFeed: false,
  redirectSubs: false,
  hideSidebar: false,
  hideEndscreen: false,
  hideShorts: true,
  hideComments: false,
  hideLivechat: false,
  hideNavsidebar: false,
  hideExplore: false,
  hideSubsclutter: false,
  hideHeader: false,
  hideMixes: false,
  hideMerch: false,
  hideInfocards: false,
  disableAutoplay: false
};

const MAPPING = {
  master: 'data-x8m2k9',
  hideHomeFeed: 'data-h7f1w0',
  hideSidebar: 'data-s3b9v1',
  hideEndscreen: 'data-e4n8m2',
  hideShorts: 'data-s9h2k1',
  hideComments: 'data-c6m1p9',
  hideLivechat: 'data-l4c8t2',
  hideNavsidebar: 'data-n7v3s8',
  hideExplore: 'data-x1p5r9',
  hideSubsclutter: 'data-u2b7c1',
  hideHeader: 'data-h9d2r4',
  hideMixes: 'data-m3x8p1',
  hideMerch: 'data-m8r2c7',
  hideInfocards: 'data-i5n1c3'
};

// Cache settings in memory to avoid storage reads on every mutation
let cachedSettings = { ...DEFAULT_SETTINGS };

function applySettingsToDOM(settings) {
  cachedSettings = settings;
  const html = document.documentElement;
  for (const [key, attr] of Object.entries(MAPPING)) {
    html.setAttribute(attr, settings[key]);
  }
}

function checkRedirectAndAutoplay() {
  if (!cachedSettings.master) return;

  if (cachedSettings.redirectSubs && cachedSettings.hideHomeFeed) {
    const path = window.location.pathname;
    if (path === '/' || path === '') {
      window.location.replace('/feed/subscriptions');
    }
  }

  if (cachedSettings.disableAutoplay) {
    const autoplayButton = document.querySelector('.ytp-autonav-toggle-button[aria-checked="true"]:not([data-k9m2x1])');
    if (autoplayButton) {
      autoplayButton.setAttribute('data-k9m2x1', 'true');
      autoplayButton.click();
    }
  }
}

let debounceTimer = null;
function debouncedCheck() {
  if (debounceTimer) return;
  debounceTimer = setTimeout(() => {
    debounceTimer = null;
    checkRedirectAndAutoplay();
  }, 300);
}

async function init() {
  try {
    const settings = await browser.storage.local.get(DEFAULT_SETTINGS);
    applySettingsToDOM(settings);
    checkRedirectAndAutoplay();

    browser.storage.onChanged.addListener((changes, area) => {
      if (area === 'local') {
        browser.storage.local.get(DEFAULT_SETTINGS).then(newSettings => {
          applySettingsToDOM(newSettings);
          checkRedirectAndAutoplay();
        }).catch(err => console.error(err));
      }
    });

    window.addEventListener('yt-navigate-finish', () => {
      checkRedirectAndAutoplay();
    });

    const observer = new MutationObserver(() => {
      if (cachedSettings.master && cachedSettings.disableAutoplay) {
        debouncedCheck();
      }
    });

    observer.observe(document.documentElement, { childList: true, subtree: true });
  } catch (error) {
    console.error("Error in content script: " + error);
  }
}

init();
