const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

const repoRoot = path.join(__dirname, '..');
const pricingDir = path.join(repoRoot, 'src', 'component', 'Pricing');

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      return walk(fullPath);
    }
    return /\.(jsx?|tsx?)$/i.test(entry.name) ? [fullPath] : [];
  });
}

function extractPricingLinks(filePath) {
  const source = fs.readFileSync(filePath, 'utf8');
  const cardRegex = /<PriceCard4\b([\s\S]*?)\/>/g;
  const links = [];
  let match;

  while ((match = cardRegex.exec(source)) !== null) {
    const tagContent = match[1];
    const linkMatch = tagContent.match(/link\s*=\s*(?:"([^"]*)"|'([^']*)')/);
    const titleMatch = tagContent.match(/planname\s*=\s*(?:"([^"]*)"|'([^']*)')/);
    const currencyMatch = tagContent.match(/currency\s*=\s*(?:"([^"]*)"|'([^']*)')/);
    const link = linkMatch && (linkMatch[1] || linkMatch[2]);

    if (!link || !/^https?:\/\//i.test(link)) {
      continue;
    }

    links.push({
      source: path.relative(repoRoot, filePath).replace(/\\/g, '/'),
      title: titleMatch && (titleMatch[1] || titleMatch[2]) || null,
      currency: currencyMatch && (currencyMatch[1] || currencyMatch[2]) || null,
      link,
    });
  }

  return links;
}

async function scrapePage(browser, item) {
  const page = await browser.newPage();
  try {
    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36');
    await page.goto(item.link, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await delay(4000);

    const result = await page.evaluate(() => {
      const bodyText = document.body ? document.body.innerText.replace(/\s+/g, ' ').trim() : '';
      const prices = Array.from(new Set((bodyText.match(/(?:€|£|\$)\s?\d+(?:[.,]\d+)?(?:\/\w+)?/g) || []).map((value) => value.trim())));
      return {
        title: document.title || null,
        bodyText,
        prices,
      };
    });

    return {
      ...item,
      pageTitle: result.title,
      extractedPrices: result.prices,
      bodySnippet: result.bodyText.slice(0, 300),
    };
  } catch (error) {
    return {
      ...item,
      error: error.message,
    };
  } finally {
    await page.close();
  }
}

async function main() {
  const pricingFiles = walk(pricingDir);
  const links = pricingFiles.flatMap(extractPricingLinks);
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    const results = [];
    for (const item of links) {
      results.push(await scrapePage(browser, item));
    }
    console.log(JSON.stringify(results, null, 2));
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});