import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.join(process.cwd(), 'out');

function walkHtmlFiles(dir, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkHtmlFiles(fullPath, results);
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      results.push(fullPath);
    }
  }
  return results;
}

test('Ahrefs technical audit fixes in built static out/ HTML', () => {
  assert.ok(fs.existsSync(OUT_DIR), 'out/ directory must exist (run npm run build first)');
  const htmlFiles = walkHtmlFiles(OUT_DIR);
  assert.ok(htmlFiles.length > 200, `Expected >200 built HTML files, found ${htmlFiles.length}`);

  const unprotectedEmailFiles = [];
  const softwareSchemaFiles = [];
  const invalidArticleFiles = [];

  for (const filePath of htmlFiles) {
    const rel = path.relative(OUT_DIR, filePath);
    const html = fs.readFileSync(filePath, 'utf8');

    // 1. Every rendered HTML occurrence of hello@crecalculators.com or mayday0064@gmail.com outside <script> must be wrapped by <!--email_off-->...<!--/email_off-->
    const htmlWithoutScripts = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
    const strippedEmailOff = htmlWithoutScripts.replace(/<!--email_off-->[\s\S]*?<!--\/email_off-->/g, '');
    if (strippedEmailOff.includes('hello@crecalculators.com') || strippedEmailOff.includes('mayday0064@gmail.com')) {
      unprotectedEmailFiles.push(rel);
    }

    // 2. Zero SoftwareApplication JSON-LD (Google Rich Results error without aggregateRating/review)
    if (html.includes('"@type":"SoftwareApplication"') || html.includes('"@type": "SoftwareApplication"')) {
      softwareSchemaFiles.push(rel);
    }

    // 3. Every page containing <article must belong to a guide article with Article JSON-LD and <time dateTime>
    if (/<article\b/i.test(html)) {
      const hasArticleSchema =
        html.includes('"@type":"Article"') || html.includes('"@type": "Article"');
      const hasTimeTag = /<time\b[^>]*datetime="2026-/i.test(html);
      if (!hasArticleSchema || !hasTimeTag) {
        invalidArticleFiles.push({
          rel,
          hasArticleSchema,
          hasTimeTag,
        });
      }
    }
  }

  assert.deepEqual(
    unprotectedEmailFiles,
    [],
    `Found unprotected email occurrences outside <!--email_off-->: ${unprotectedEmailFiles.join(', ')}`
  );
  assert.deepEqual(
    softwareSchemaFiles,
    [],
    `Found SoftwareApplication JSON-LD in: ${softwareSchemaFiles.join(', ')}`
  );
  assert.deepEqual(
    invalidArticleFiles,
    [],
    `Found <article> pages missing Article schema or <time datetime>: ${JSON.stringify(invalidArticleFiles)}`
  );

  for (const rel of ['en/contact/index.html', 'en/about/index.html']) {
    const html = fs.readFileSync(path.join(OUT_DIR, rel), 'utf8');
    assert.ok(
      html.includes('<!--email_off-->') && html.includes('hello@crecalculators.com'),
      `Expected protected hello@crecalculators.com in ${rel}`
    );
  }
});
