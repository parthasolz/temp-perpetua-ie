const fs = require('fs');
const path = require('path');

function readInput() {
  const filePath = process.argv[2] || path.join(__dirname, '..', 'live-pricing-output.json');
  if (!fs.existsSync(filePath)) {
    throw new Error(`Input file not found: ${filePath}`);
  }

  const raw = fs.readFileSync(filePath, 'utf8').trim();
  if (!raw) {
    return [];
  }

  return JSON.parse(raw);
}

function pickLivePrice(entry) {
  if (entry.extractedPrices && entry.extractedPrices.length > 0) {
    return entry.extractedPrices[0];
  }

  return entry.error ? 'unavailable' : 'unavailable';
}

function escapeCell(value) {
  return String(value ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
}

function makeTable(rows) {
  const header = ['Plan', 'Source', 'Source URL', 'Live Price', 'Status'];
  const lines = [
    `| ${header.join(' | ')} |`,
    `| ${header.map(() => '---').join(' | ')} |`,
  ];

  for (const row of rows) {
    lines.push(
      `| ${escapeCell(row.title)} | ${escapeCell(row.source)} | ${escapeCell(row.link)} | ${escapeCell(row.livePrice)} | ${escapeCell(row.status)} |`
    );
  }

  return lines.join('\n');
}

function main() {
  const results = readInput();
  const rows = results
    .map((entry) => {
      const status = entry.extractedPrices && entry.extractedPrices.length > 0 ? 'ok' : (entry.error ? 'blocked' : 'unavailable');
      return {
        title: entry.title || '',
        source: entry.source || '',
        link: entry.link || '',
        livePrice: pickLivePrice(entry),
        status,
      };
    })
    .filter((row) => row.title && row.link)
    .sort((left, right) => left.source.localeCompare(right.source) || left.title.localeCompare(right.title));

  console.log(makeTable(rows));
}

main();