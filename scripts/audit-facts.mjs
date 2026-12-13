// Fails when stale or forbidden facts appear in the data layer and static text.
// Usage: node scripts/audit-facts.mjs [--all]  (--all also scans .svelte pages)
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const ALL = process.argv.includes('--all');
const targets = ['src/lib/data/seo.ts', 'src/lib/data/projects.ts', 'static/llms.txt'];

function walk(dir, out = []) {
	for (const name of readdirSync(dir)) {
		if (name === 'Others' || name === 'vendor') continue;
		const p = join(dir, name);
		if (statSync(p).isDirectory()) walk(p, out);
		else if (['.svelte', '.ts'].includes(extname(p))) out.push(p);
	}
	return out;
}
const files = ALL ? walk('src').concat(['static/llms.txt']) : targets;

const rules = [
	[/\b7\+?\s*years?\b/i, 'stale years (use 8, from profile.ts)'],
	[/\bLead\b(?!er)/, '"Lead" must not appear in any title'],
	[/Senior Product Designer/, 'headline is "Product Designer"'],
	[/−43%|-43%/, 'unapproved metric: onboarding drop-off −43%'],
	[/PageSpeed\s*100/i, 'unapproved metric: PageSpeed 100']
];

let failures = 0;
for (const f of files) {
	const lines = readFileSync(f, 'utf8').split('\n');
	lines.forEach((line, i) => {
		if (/^\s*(\/\/|\*|\/\*)/.test(line)) return; // comments may quote forbidden words
		// A line, or the line after a TODO(owner) comment, is considered flagged.
		if (/TODO\(owner\)/.test(line) || /TODO\(owner\)/.test(lines[i - 1] ?? '')) return;
		for (const [re, msg] of rules) {
			if (re.test(line)) {
				failures++;
				console.log(`${f}:${i + 1}  ${msg}\n    ${line.trim().slice(0, 140)}`);
			}
		}
	});
}
console.log(failures ? `\n${failures} issue(s) found` : 'audit-facts: clean');
process.exit(failures ? 1 : 0);
