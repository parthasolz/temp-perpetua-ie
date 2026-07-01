const fs = require('fs');
const path = require('path');

const repoRoot = path.join(__dirname, '..');
const pricingDir = path.join(repoRoot, 'src', 'component', 'Pricing');
const pricingPage = path.join(repoRoot, 'src', 'pages', 'Pricing.jsx');

const propsToExtract = [
  'planname',
  'currency',
  'currencyMembershipOffer',
  'MembershipOfferPeriod',
  'buttonTitle',
  'link',
  'description',
  'tagTitle',
  'offer',
  'comparePrice',
  'price',
  'targetBlank',
  'isOffer',
];

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      return walk(fullPath);
    }
    return /\.(jsx?|tsx?)$/i.test(entry.name) ? [fullPath] : [];
  });
}

function extractQuotedProp(tagContent, propName) {
  const pattern = new RegExp(`${propName}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'm');
  const match = tagContent.match(pattern);
  return match ? (match[1] ?? match[2] ?? null) : null;
}

function extractCards(filePath) {
  const source = fs.readFileSync(filePath, 'utf8');
  const cardRegex = /<PriceCard4\b([\s\S]*?)\/>/g;
  const cards = [];
  let match;

  while ((match = cardRegex.exec(source)) !== null) {
    const tagContent = match[1];
    const card = {
      source: path.relative(repoRoot, filePath).replace(/\\/g, '/'),
    };

    for (const propName of propsToExtract) {
      const value = extractQuotedProp(tagContent, propName);
      if (value !== null) {
        card[propName] = value;
      }
    }

    if (Object.keys(card).length > 1) {
      cards.push(card);
    }
  }

  return cards;
}

const inputFiles = [pricingPage, ...walk(pricingDir)];
const results = inputFiles.flatMap(extractCards);

console.log(JSON.stringify(results, null, 2));