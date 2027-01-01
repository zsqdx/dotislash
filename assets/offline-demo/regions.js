// Public Apple storefront examples as of 2026-12-31 (PT). Source: apps.apple.com/{region}/app/id6830996469.
// Values are hundredths of the named currency, including JPY, VND and KRW. No currency conversion.
(() => {
  const prices = {
    au: ["AUD", 9999, 22999],
    at: ["EUR", 6999, 17999],
    br: ["BRL", 39990, 99990],
    ca: ["CAD", 7999, 19999],
    dk: ["DKK", 49900, 129900],
    fr: ["EUR", 6999, 17999],
    de: ["EUR", 6999, 17999],
    hk: ["HKD", 48800, 118800],
    in: ["INR", 590000, 1490000],
    jp: ["JPY", 1000000, 2500000],
    mx: ["MXN", 129900, 299900],
    nz: ["NZD", 9999, 29999],
    ru: ["RUB", 499000, 1299000],
    sa: ["SAR", 24999, 59999],
    sg: ["SGD", 8998, 19998],
    kr: ["KRW", 9900000, 22900000],
    es: ["EUR", 6999, 17999],
    ch: ["CHF", 5000, 14000],
    tw: ["TWD", 199000, 499000],
    gb: ["GBP", 5999, 14999],
    us: ["USD", 5999, 14999],
    vn: ["VND", 199900000, 499900000]
  };
  const table = document.querySelector('.plan-costs');
  const picker = document.querySelector('.region-picker');
  const select = document.getElementById('region-choice');
  const summary = document.getElementById('price-difference');
  const source = document.getElementById('region-source');
  if (!table || !picker || !select || !summary || !source || typeof Intl.DisplayNames !== 'function') return;

  const german = document.documentElement.lang === 'de';
  const lang = german ? 'de-DE' : 'en-US';
  const names = new Intl.DisplayNames([lang], {type: 'region'});
  const name = key => names.of(key.toUpperCase());
  const regions = Object.keys(prices).sort((a, b) => name(a).localeCompare(name(b), lang));
  for (const key of regions) {
    select.add(new Option(name(key) + ' (' + prices[key][0] + ')', key));
  }
  const defaultKey = german ? 'de' : 'us';
  const params = new URLSearchParams(location.search);
  const requested = params.getAll('region');
  select.value = requested.length === 1 && regions.includes(requested[0]) ? requested[0] : defaultKey;

  function render() {
    if (!regions.includes(select.value)) return;
    const key = select.value;
    const [currency, annual, lifetime] = prices[key];
    const number = new Intl.NumberFormat(lang, {
      minimumFractionDigits: annual % 100 || lifetime % 100 ? 2 : 0,
      maximumFractionDigits: 2
    });
    const amount = n => number.format(n / 100);
    // Compare full payments, with the first *strictly* lower lifetime total as the cutoff.
    const cutoff = Math.floor(lifetime / annual) + 1;
    const difference = amount(annual * cutoff - lifetime) + ' ' + currency;
    table.caption.textContent = name(key) + ' · ' + currency + (german ? ' · Stand 31.12.2026' : ' · Dec 31, 2026');
    const body = table.tBodies[0];
    body.replaceChildren();
    for (let y = 1; y <= cutoff; y++) {
      const row = body.insertRow();
      const heading = document.createElement('th');
      heading.scope = 'row';
      heading.textContent = y + (german ? (y === 1 ? ' Jahr' : ' Jahre') : (y === 1 ? ' year' : ' years'));
      row.append(heading);
      row.insertCell().textContent = amount(y * annual);
      row.insertCell().textContent = amount(lifetime);
    }
    summary.textContent = german
      ? 'Bis zur ' + (cutoff - 1) + '. Jahreszahlung ist das Abo günstiger. Bei der ' + cutoff + '. Zahlung kostet der Einmalkauf insgesamt ' + difference + ' weniger. Gerechnet mit unveränderten Preisen, ohne Probezeit oder Rabatte.'
      : 'Annual costs less for the first ' + (cutoff - 1) + ' years. After ' + cutoff + ' annual payments, lifetime costs ' + difference + ' less in total. This assumes unchanged prices and excludes trials and discounts.';
    source.href = 'https://apps.apple.com/' + key + '/app/id6830996469';
    source.textContent = german ? 'Preise im App Store prüfen (' + name(key) + ')' : 'Check App Store prices (' + name(key) + ')';
    source.parentElement.hidden = false;
  }

  select.addEventListener('change', render);
  render();
  picker.hidden = false;
})();
