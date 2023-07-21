// COLLAGE — builds per-country view of the catalog from site/data/catalog.json.
// Output: site/data/countries/index.json, site/data/countries/<cc>/index.json
// and site/data/countries/<cc>/<examId>.json. Canonical exam files still live
// under site/data/<cc>/<examId>/<version>/.
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = resolve(ROOT, 'site');
const DATA = resolve(SITE, 'data');
const OUT = resolve(DATA, 'countries');

async function main() {
  const catalog = JSON.parse(await readFile(resolve(DATA, 'catalog.json'), 'utf8'));
  await rm(OUT, { recursive: true, force: true });
  await mkdir(OUT, { recursive: true });
  const byCountry = new Map();
  for (const e of catalog.exams) {
    if (!byCountry.has(e.countryCode)) byCountry.set(e.countryCode, []);
    byCountry.get(e.countryCode).push(e);
  }
  const countries = [];
  for (const [cc, exams] of [...byCountry.entries()].sort()) {
    const dir = resolve(OUT, cc);
    await mkdir(dir, { recursive: true });
    const countryName = exams[0].countryName;
    const entries = exams.map((e) => ({
      examKey: `${e.countryCode}/${e.examId}`,
      examId: e.examId,
      title: e.title,
      locale: e.locale,
      contentVersion: e.contentVersion,
      year: e.year || null,
      category: e.category || '',
      languages: e.languages || [],
      updatedAt: e.updatedAt || null,
      region: e.region,
      contentKind: e.contentKind,
      blueprintUrl: e.blueprintUrl
    }));
    await writeFile(resolve(dir, 'index.json'), JSON.stringify({ countryCode: cc, countryName, region: exams[0].region, exams: entries }));
    for (const entry of entries) {
      await writeFile(resolve(dir, `${entry.examId}.json`), JSON.stringify(entry));
    }
    countries.push({ countryCode: cc, countryName, region: exams[0].region, examCount: entries.length, exams: entries.map((e) => ({ examKey: e.examKey, title: e.title, region: e.region, contentKind: e.contentKind, blueprintUrl: e.blueprintUrl })) });
  }
  await writeFile(resolve(OUT, 'index.json'), JSON.stringify({
    schemaVersion: 1,
    generatedFrom: 'data/catalog.json',
    countryCount: countries.length,
    examCount: catalog.exams.length,
    countries
  }));
  console.log(`country data built: ${countries.length} countries, ${catalog.exams.length} exams`);
}

main().catch((err) => { console.error(err); process.exit(1); });
