// scripts/generate-pricing-html.js
// Generates build/pricing/index.html with pricing data embedded as plain HTML
// so that non-JS crawlers (search engines, AI tools) can read perpetua.ie/pricing.

const fs = require('fs');
const path = require('path');

const repoRoot = path.join(__dirname, '..');
const pricingDir = path.join(repoRoot, 'src', 'component', 'Pricing');
const pricingPage = path.join(repoRoot, 'src', 'pages', 'Pricing.jsx');
const buildDir = path.join(repoRoot, 'build');
const indexTemplate = path.join(buildDir, 'index.html');

// ── helpers ──────────────────────────────────────────────────────────────────

const propsToExtract = [
  'planname', 'currency', 'currencyMembershipOffer', 'MembershipOfferPeriod',
  'buttonTitle', 'link', 'description', 'tagTitle', 'offer',
  'comparePrice', 'price', 'targetBlank', 'isOffer',
];

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(fullPath);
    return /\.(jsx?|tsx?)$/i.test(entry.name) ? [fullPath] : [];
  });
}

function extractQuotedProp(tagContent, propName) {
  const re = new RegExp(`${propName}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'm');
  const m = tagContent.match(re);
  return m ? (m[1] ?? m[2] ?? null) : null;
}

function extractCards(filePath) {
  const source = fs.readFileSync(filePath, 'utf8');
  const re = /<PriceCard4\b([\s\S]*?)\/>/g;
  const cards = [];
  let m;
  while ((m = re.exec(source)) !== null) {
    const tag = m[1];
    const card = { _file: path.basename(filePath) };
    for (const prop of propsToExtract) {
      const v = extractQuotedProp(tag, prop);
      if (v !== null) card[prop] = v;
    }
    if (Object.keys(card).length > 1) cards.push(card);
  }
  return cards;
}

function esc(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// ── category grouping ────────────────────────────────────────────────────────

const CATEGORY_MAP = {
  'StudioPricingWaper.jsx':           'Studio Credits',
  'StudioMembershipPricingWraper.jsx':'Studio Memberships',
  'JustGymPricingWrapper.jsx':        'JustGym Memberships',
  'HyroxPricingWrapper.jsx':          'HYROX Memberships',
  'CrossFitPricingWrapper.jsx':       'CrossFit Memberships',
  'GiftCardWrapper.jsx':              'Gift Cards',
  'BlackFridayPriceWrapper.jsx':      'Special Offers',
  'PricingWraper.jsx':                'Other Plans',
};

function groupCards(cards) {
  const groups = {};
  for (const card of cards) {
    const label = CATEGORY_MAP[card._file] || 'Other Plans';
    if (!groups[label]) groups[label] = [];
    groups[label].push(card);
  }
  return groups;
}

// ── HTML generation ──────────────────────────────────────────────────────────

function buildPricingSection(label, cards) {
  const items = cards
    .filter(c => c.planname && c.currency)
    .map(c => {
      const desc = c.description ? `<p class="pp-desc">${esc(c.description)}</p>` : '';
      const offer = c.offer ? `<span class="pp-offer">${esc(c.offer)}</span>` : '';
      const perCredit = c.currencyMembershipOffer ? ` <small>(${esc(c.currencyMembershipOffer)})</small>` : '';
      return `<li class="pp-item"><strong>${esc(c.planname)}</strong> — ${esc(c.currency)}${perCredit}${offer}${desc}</li>`;
    })
    .join('\n        ');

  if (!items) return '';
  return `<section class="pp-section">
    <h2>${esc(label)}</h2>
    <ul>${items}
    </ul>
  </section>`;
}

function buildJsonLd(groups) {
  const offers = [];
  for (const [category, cards] of Object.entries(groups)) {
    for (const c of cards) {
      if (!c.planname || !c.currency) continue;
      const rawPrice = (c.currency || '').replace(/[^0-9.]/g, '');
      if (!rawPrice) continue;
      offers.push({
        '@type': 'Offer',
        name: c.planname,
        description: c.description || c.offer || category,
        price: rawPrice,
        priceCurrency: 'EUR',
        url: c.link && /^https?:\/\//.test(c.link) ? c.link : `https://perpetua.ie/pricing`,
        category,
      });
    }
  }
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Perpetua Fitness Pricing',
    url: 'https://perpetua.ie/pricing',
    numberOfItems: offers.length,
    itemListElement: offers.map((o, i) => ({ '@type': 'ListItem', position: i + 1, item: o })),
  }, null, 2);
}

// ── main ─────────────────────────────────────────────────────────────────────

function main() {
  if (!fs.existsSync(indexTemplate)) {
    console.error('❌ build/index.html not found — run `npm run build` first');
    process.exit(1);
  }

  console.log('Extracting pricing data from source…');
  const inputFiles = [
    ...(fs.existsSync(pricingPage) ? [pricingPage] : []),
    ...walk(pricingDir),
  ];
  const allCards = inputFiles.flatMap(extractCards);
  console.log(`✓ Found ${allCards.length} pricing cards`);

  const groups = groupCards(allCards);
  const sections = Object.entries(groups)
    .map(([label, cards]) => buildPricingSection(label, cards))
    .filter(Boolean)
    .join('\n  ');

  const jsonLd = buildJsonLd(groups);

  // Build readable content block to inject into the page
  const pricingContent = `
  <!-- STATIC PRICING CONTENT: readable by crawlers and AI tools -->
  <style>
    .pp-pricing-wrap{font-family:sans-serif;max-width:900px;margin:40px auto;padding:0 20px;color:#111}
    .pp-pricing-wrap h1{font-size:2rem;margin-bottom:8px}
    .pp-pricing-wrap h2{font-size:1.25rem;border-bottom:1px solid #ddd;padding-bottom:4px;margin-top:32px}
    .pp-pricing-wrap ul{list-style:none;padding:0}
    .pp-item{padding:8px 0;border-bottom:1px solid #f0f0f0}
    .pp-offer{margin-left:8px;color:#555;font-size:.85em}
    .pp-desc{margin:4px 0 0;font-size:.85em;color:#555}
    small{color:#777}
  </style>
  <div class="pp-pricing-wrap" aria-label="Perpetua Fitness Pricing">
    <h1>Perpetua Fitness — Pricing</h1>
    <p>Dublin's leading fitness studio at Windmill Lane &amp; Lennox Street. Current membership and class pricing below.</p>
    ${sections}
  </div>
  <script type="application/ld+json">
  ${jsonLd}
  </script>
  <!-- END STATIC PRICING CONTENT -->`;

  let html = fs.readFileSync(indexTemplate, 'utf8');

  // Replace the bare noscript tag with our content inside noscript only
  html = html.replace(
    '<noscript>You need to enable JavaScript to run this app</noscript>',
    `<noscript>${pricingContent}</noscript>`
  );

  // Update meta tags for the pricing page
  html = html.replace(/<title>.*?<\/title>/, '<title>Perpetua Fitness Pricing | Memberships, Classes &amp; Credits — Dublin</title>');
  html = html.replace(
    /<meta name="description" content=".*?">/,
    '<meta name="description" content="View all Perpetua Fitness membership prices and class packs. Studio credits, JustGym, CrossFit, HYROX memberships, and intro offers in Dublin.">'
  );
  html = html.replace(
    /<meta property="og:title" content=".*?">/,
    '<meta property="og:title" content="Perpetua Fitness Pricing | Memberships &amp; Credits">'
  );
  html = html.replace(
    /<meta property="og:description" content=".*?">/,
    '<meta property="og:description" content="Studio credits, JustGym, CrossFit, HYROX memberships and intro offers at Perpetua Fitness Dublin.">'
  );
  html = html.replace(
    /<meta property="og:url" content=".*?">/,
    '<meta property="og:url" content="https://perpetua.ie/pricing">'
  );

  const outDir = path.join(buildDir, 'pricing');
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');

  console.log(`✅ build/pricing/index.html generated with ${allCards.length} pricing items`);
}

main();
