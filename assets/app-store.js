// Direct links: /apps/?app=dotislash&src=demo or /loomread/?src=demo.
// Use only the provider token issued by App Store Connect. Leave empty for plain links.
(() => {
  const providerToken = '129743226';
  const sources = new Set(['site', 'demo', 'plans', 'ram', 'gh', 'ig', 'tt', 'xhs', 'yt']);
  const pageSource = location.pathname === '/ram-checker/' ? 'ram' : 'site';
  const params = new URLSearchParams(location.search);
  const requestedApps = params.getAll('app');
  const requestedSources = params.getAll('src');

  // Destinations come only from the page's App Store anchors, never from the query.
  for (const link of document.querySelectorAll('a[href^="https://apps.apple.com/app/id"]')) {
    if (!/^https:\/\/apps\.apple\.com\/app\/id\d+$/.test(link.href)) continue;
    const shortcut = link.dataset.storeRedirect;
    const direct = requestedApps.length === 1 && requestedApps[0] === link.dataset.app;
    const defaultSource = shortcut ?? link.dataset.campaign ?? (direct ? '' : pageSource);
    const source = requestedSources.length === 0 ? defaultSource
      : requestedSources.length === 1 ? requestedSources[0] : '';

    if (/^[1-9]\d*$/.test(providerToken) && sources.has(source)) {
      const url = new URL(link.href);
      url.pathname = url.pathname.replace('/app/id', '/app/apple-store/id');
      url.search = new URLSearchParams({ pt: providerToken, ct: source, mt: '8' });
      link.href = url.href;
    }
    if (shortcut !== undefined || direct) {
      location.replace(link.href);
      return;
    }
  }
})();
