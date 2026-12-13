import { NAME, HEADLINE, SUBTITLE, YEARS_LABEL } from './profile';

export const SITE_URL = 'https://phantom-cluster.github.io';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

export interface PageSeo {
	title: string;
	description: string;
	type?: 'website' | 'article';
}

export const DEFAULT_SEO: PageSeo = {
	title: `${NAME} — ${HEADLINE} · ${SUBTITLE}`,
	description:
		`${NAME} is a ${HEADLINE} with ${YEARS_LABEL} designing SaaS products and design systems at WPMU DEV and Themeisle. Open to full-time roles in India or remote.`
};

/** Per-route SEO. Keys are pathnames without a trailing slash ('' = home). */
export const PAGE_SEO: Record<string, PageSeo> = {
	'': DEFAULT_SEO,
	'/about': {
		title: `About — ${NAME}, ${HEADLINE}`,
		description:
			`${YEARS_LABEL} designing SaaS products, design systems and WordPress products at WPMU DEV, Themeisle, Ideajam and Eclectic. Experience, skills and certifications.`
	},
	'/work': {
		title: `Selected Work — ${NAME}`,
		description:
			'Product design case studies: WPMU DEV plugin suite and SUI 3 design system, Ideajam Kanban SaaS, Eclectic travel app, and Neve starter templates.'
	},
	'/contact': {
		title: `Contact — ${NAME}`,
		description:
			`Hiring a ${HEADLINE}? Email, LinkedIn, or book a 30-minute call. Also available for select freelance projects.`
	},
	'/work/wpmu-dev-dashboard': {
		title: `WPMU DEV Plugin Suite & SUI 3 Design System — Case Study | ${NAME}`,
		description:
			// TODO(owner): removed unapproved "−43% onboarding drop-off"; re-add only if confirmed.
			'Product designer on SUI 3, one design system used across 6 WPMU DEV plugins. +47% Pro conversions, Smush 1M → 2M+ installs.',
		type: 'article'
	},
	'/work/ideajam-kanban-saas': {
		title: `Ideajam Kanban SaaS Redesign — Case Study | ${NAME}`,
		description:
			// TODO(owner): Ideajam step reduction (4 to 2 steps, −50% OR 5 to 3 clicks, −40%) is unconfirmed, so no number is stated here.
			'Redesigned a Kanban SaaS around a clear 4-stage idea flow and a white-label design system.',
		type: 'article'
	},
	'/work/eclectic-app-design': {
		title: `Eclectic Travel App Redesign — Case Study | ${NAME}`,
		description:
			// TODO(owner): "3 regional markets" removed (unapproved claim).
			'End-to-end redesign of a travel-tour app to drive purchases and repeat use: new onboarding, seek controls, transcripts and an interactive 3D map.',
		type: 'article'
	},
	'/work/themeisle-starter-templates': {
		title: `Neve Starter Templates for Themeisle — Case Study | ${NAME}`,
		description:
			// TODO(owner): removed unapproved "PageSpeed 100", "20+ niches" and "200K+ active installs" claims; re-add only if confirmed.
			'Designed 50+ starter templates for the Neve WordPress theme (the library is 110+ today).',
		type: 'article'
	},
	'/work/spotify-redesign': {
		title: `Spotify Redesign Concept | ${NAME}`,
		description:
			'Concept redesign of the Spotify listening experience: now-playing hierarchy, queue management and contextual browsing. Led to my role at Themeisle.',
		type: 'article'
	},
	'/work/discord-redesign': {
		title: `Discord Redesign & New Features Concept | ${NAME}`,
		description:
			'Concept for Discord power users: cross-server activity feed, interest-based Stage discovery and notification triage. Helped land my role at WPMU DEV.',
		type: 'article'
	},
	'/work/effido-productivity-app': {
		title: `Effido Productivity App Concept | ${NAME}`,
		description:
			'A focus-first task app built on Now / Today / Later to reduce cognitive load. Concept project that helped land my role at WPMU DEV.',
		type: 'article'
	},
	'/work/wordpress-redesign': {
		title: `WordPress Admin Redesign Concept | ${NAME}`,
		description:
			'Concept modernising the WordPress admin: Gutenberg toolbar, collapsible sidebar and plugin management for large installs.',
		type: 'article'
	},
	'/work/alt-news-concept': {
		title: `Alt News Fact-Check Platform Concept | ${NAME}`,
		description:
			'A credibility-first news reading interface where verification status is a visual layer over every headline.',
		type: 'article'
	}
};

export function seoFor(pathname: string): PageSeo {
	const key = pathname.replace(/\.html$/, '').replace(/\/$/, '');
	return PAGE_SEO[key] ?? DEFAULT_SEO;
}

export function canonicalFor(pathname: string): string {
	const key = pathname.replace(/\.html$/, '').replace(/\/$/, '');
	return `${SITE_URL}${key || '/'}`;
}
