import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.join(process.cwd(), 'out');
const GA_ID = 'G-6BHDYW3FH6';

test('GA4 gtag.js and Consent Mode v2 are injected across localized pages and 404', () => {
  const samplePages = [
    'en/index.html',
    'zh/index.html',
    'es/index.html',
    'pt/index.html',
    'en/calculators/cap-rate/index.html',
    '404.html',
  ];

  for (const rel of samplePages) {
    const filePath = path.join(OUT_DIR, rel);
    assert.ok(fs.existsSync(filePath), `Missing built file: ${rel}`);
    const html = fs.readFileSync(filePath, 'utf8');

    const gtagScriptMatches =
      html.match(
        new RegExp(`<script[^>]+src="https://www\\.googletagmanager\\.com/gtag/js\\?id=${GA_ID}"`, 'g')
      ) || [];
    assert.equal(
      gtagScriptMatches.length,
      1,
      `Expected exactly 1 <script src="...gtag/js?id=${GA_ID}"> in ${rel}, found ${gtagScriptMatches.length}`
    );

    assert.ok(
      html.includes(`gtag('config','${GA_ID}'`),
      `Expected gtag('config','${GA_ID}') call in ${rel}`
    );

    if (rel !== '404.html') {
      assert.ok(
        html.includes("gtag('consent','default'"),
        `Expected Google Consent Mode v2 default in ${rel}`
      );
    }
  }
});
