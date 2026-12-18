// Makes one resume PDF per colour scheme, for the Download button.
// Run by .github/workflows/deploy.yaml on GitHub; you never need to run it.
//
//   node make-pdfs.mjs <site folder> <base url>
//
// <site folder> is the main site's docs/ with this repo's docs/ copied into
// <site folder>/resume (see deploy.yaml). <base url> serves <site folder>.
import { chromium } from 'playwright';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const [siteDir, base] = process.argv.slice(2);

// The scheme names come straight from the main site's scheme.js, so new or
// renamed schemes are picked up automatically.
const schemeJs = readFileSync(join(siteDir, 'assets/js/scheme.js'), 'utf8');
const schemes = [...schemeJs.match(/var schemes = \[([^\]]*)\]/)[1].matchAll(/'([^']+)'/g)].map(m => m[1]);

const outDir = join(siteDir, 'resume/assets/pdf/resume');
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ colorScheme: 'light' });
const pdfOptions = { format: 'Letter', printBackground: true, preferCSSPageSize: true };
const pageCount = pdf => (pdf.toString('latin1').match(/\/Type\s*\/Page(?![s\w])/g) || []).length;
let problems = 0;

for (const scheme of schemes) {
	await page.goto(`${base}/resume/?scheme=${scheme}`, { waitUntil: 'networkidle' });
	await page.emulateMedia({ media: 'print' });
	// Make sure Inter (the print font) has fully loaded before saving
	await page.evaluate(() => Promise.all(
		['400', '500', '600', '700', 'italic 400'].map(w => document.fonts.load(`${w} 10pt Inter`))
	).then(() => document.fonts.ready));

	// Keep Employment History on page 1: test-print only page 1's content, and
	// while it runs over one page, leave out the oldest printed role (resume.js)
	const left = [];
	await page.evaluate(() => window.printFit && window.printFit.test(true));
	while (pageCount(await page.pdf(pdfOptions)) > 1) {
		const title = await page.evaluate(() => (window.printFit ? window.printFit.dropOldest() : null));
		if (!title) break;
		left.push(title);
	}
	await page.evaluate(() => window.printFit && window.printFit.test(false));
	if (left.length) console.log(`${scheme}: left out to fit page 1: ${left.join(', ')}`);

	const pdf = await page.pdf(pdfOptions);
	const file = join(outDir, `michael-raiwet-resume-${scheme}.pdf`);
	writeFileSync(file, pdf);

	const pages = pageCount(pdf);
	console.log(`${scheme}: ${pages} pages`);
	if (pages !== 2) {
		problems++;
		console.log(`::warning title=Resume PDF is ${pages} pages::The ${scheme} PDF came out at ${pages} pages instead of 2. Trim some text (see guides/resume.md).`);
	}
}

await browser.close();

// The date the PDFs were made (Regina time), shown on the Download button
const date = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Regina' });  // YYYY-MM-DD
writeFileSync(join(outDir, 'pdf-date.json'), JSON.stringify({ date }) + '\n');
console.log(`PDF date: ${date}`);
console.log(problems ? `${problems} PDF(s) not 2 pages (published anyway)` : `All ${schemes.length} PDFs are 2 pages.`);
