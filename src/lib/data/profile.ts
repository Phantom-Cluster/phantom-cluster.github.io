/**
 * Single source of truth for personal and career facts.
 * Every page, meta tag and llms.txt line must take these values from here.
 * `null` means "not confirmed yet" - never replace a null with a guess.
 */

export const NAME = 'Hitanshu Sahu';
export const HEADLINE = 'Product Designer';
export const SUBTITLE = 'SaaS, design systems, design and build';

/** Career start: July 2018. Years counted to Dec 2026 and confirmed by the owner. */
export const CAREER_START = { month: 'Jul', year: 2018 } as const;
export const YEARS_EXPERIENCE = 8;
export const YEARS_LABEL = `${YEARS_EXPERIENCE} years`;

export interface Role {
	id: string;
	company: string;
	title: string;
	/** Short card label, e.g. "Product Designer · 2025". */
	start: string;
	end: string | null; // null = ongoing
	current: boolean;
}

export const ROLES: Role[] = [
	{
		id: 'independent',
		company: 'Independent',
		title: 'Independent Product Designer and Builder',
		start: 'Sep 2026',
		end: null,
		current: true
	},
	{
		id: 'sometechwork',
		company: 'SomeTechWork',
		title: 'Web Designer',
		start: 'Dec 2025',
		end: 'Jun 2026',
		current: false
	},
	{
		id: 'eclectic',
		company: 'Eclectic',
		title: 'Product Designer',
		start: 'Mar 2025',
		end: 'Nov 2025',
		current: false
	},
	{
		id: 'wpmu-dev',
		company: 'WPMU DEV',
		// Never use "Lead" in any title.
		title: 'UI-UX (Product Designer)',
		start: 'May 2022',
		end: 'Sep 2024',
		current: false
	},
	{
		id: 'ideajam',
		company: 'Ideajam',
		title: 'UI/UX Designer',
		start: 'Aug 2021',
		end: 'Jan 2022',
		current: false
	},
	{
		id: 'searchmetrics',
		company: 'Searchmetrics',
		title: 'SaaS Video and Brand Designer',
		start: 'May 2021',
		end: 'Jan 2022',
		current: false
	},
	{
		id: 'themeisle',
		company: 'Themeisle',
		title: 'Starter Template Designer',
		start: 'Jul 2018',
		end: 'May 2021',
		current: false
	}
];

export function roleById(id: string): Role {
	const role = ROLES.find((r) => r.id === id);
	if (!role) throw new Error(`Unknown role id: ${id}`);
	return role;
}

/** "Dec 2025 – Jun 2026" or "Sep 2026 – Present". */
export function roleDates(role: Role): string {
	return `${role.start} – ${role.end ?? 'Present'}`;
}

/** "2021–22", or "2025" when start and end year match. */
export function roleYears(role: Role): string {
	const y1 = role.start.slice(-4);
	const y2 = role.end?.slice(-4);
	if (!y2) return `${y1}–present`;
	return y1 === y2 ? y1 : `${y1}–${y2.slice(-2)}`;
}

/** Card label: "Ideajam" style short form, e.g. "UI/UX Designer · 2021–22". */
export function roleCardLabel(role: Role): string {
	const y1 = role.start.slice(-4);
	const y2 = role.end?.slice(-4);
	if (!y2) return `${role.title} · ${y1}–present`;
	if (y1 === y2) return `${role.title} · ${y1}`;
	return `${role.title} · ${y1}–${y2.slice(-2)}`;
}

export const CURRENT_FOCUS =
	'Designing and building an operations platform for small hospitality and healthcare businesses (orders, kitchen display, inventory, staff and leave). The cafe version is close to launch.';
// Do not name the product or show pricing.

export const COMMUNITY = [
	'Organizer, GDG Kanpur',
	'n8n ambassador; runs n8n Kanpur meetups',
	'Mentors designers in the Google developer community'
] as const;

/** Approved metrics only. Anything else on the site needs a TODO until confirmed. */
export const METRICS = {
	sui3: 'SUI 3 used across 6 WPMU DEV plugins',
	neveTemplates: '50+ Neve starter templates designed (library is 110+ today)',
	smushInstalls: 'Smush grew from 1M to 2M+ active installs',
	proConversions: 'Pro conversions +47%',
	bounceRate: 'Bounce rate −37%',
	/** Chosen by the owner 2026-12-13 (over 80%). */
	wpmuPerformance: 'WPMU performance gain +75%',
	/** Chosen by the owner 2026-12-13 (over "5 to 3 clicks, −40%"). */
	ideajam: 'Ideajam: 4 to 2 steps, −50%'
} as const;

export const SITE_SUMMARY = `${HEADLINE} with ${YEARS_LABEL} designing SaaS products and design systems, including WordPress products at WPMU DEV and Themeisle.`;
