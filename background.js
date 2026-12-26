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

browser.runtime.onInstalled.addListener(async () => {
  try {
    const current = await browser.storage.local.get(DEFAULT_SETTINGS);
    await browser.storage.local.set({ ...DEFAULT_SETTINGS, ...current });
  } catch (error) {
    console.error("Failed to initialize storage: " + error);
  }
});
