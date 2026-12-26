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

document.addEventListener('DOMContentLoaded', async () => {
  try {
    const settings = await browser.storage.local.get(DEFAULT_SETTINGS);

    // Populate checkboxes
    for (const [key, value] of Object.entries(settings)) {
      const checkbox = document.getElementById(key);
      if (checkbox) {
        checkbox.checked = value;
        checkbox.addEventListener('change', async (e) => {
          try {
            await browser.storage.local.set({ [key]: e.target.checked });
          } catch (err) {
            console.error("Failed to save setting: " + err);
          }
        });
      }
    }
  } catch (error) {
    console.error("Error loading popup settings: " + error);
  }
});
