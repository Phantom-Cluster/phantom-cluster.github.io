export const SITE_URL = 'https://phantom-cluster.github.io';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

export interface PageSeo {
	title: string;
	description: string;
	type?: 'website' | 'article';
}

const NAME = 'Hitanshu Sahu';

export const DEFAULT_SEO: PageSeo = {
	title: `${NAME} — Senior Product Designer · SaaS & Design Systems`,
	description:
		'Hitanshu Sahu is a Senior Product Designer with 7 years designing SaaS products and design systems at WPMU DEV and Themeisle. Open to full-time roles in India or remote.'
};

/** Per-route SEO. Keys are pathnames without a trailing slash ('' = home). */
export const PAGE_SEO: Record<string, PageSeo> = {
	'': DEFAULT_SEO,
	'/about': {
		title: `About — ${NAME}, Senior Product Designer`,
		description:
			'7 years designing SaaS products, design systems and WordPress products at WPMU DEV, Themeisle, Ideajam and Eclectic. Experience, skills and certifications.'
	},
	'/work': {
		title: `Selected Work — ${NAME}`,
		description:
			'Product design case studies: WPMU DEV plugin suite and SUI 3 design system, Ideajam Kanban SaaS, Eclectic travel app, and Neve starter templates.'
	},
	'/contact': {
		title: `Contact — ${NAME}`,
		description:
			'Hiring a Senior Product Designer? Email, LinkedIn, or book a 30-minute call. Also available for select freelance projects.'
	},
	'/work/wpmu-dev-dashboard': {
		title: `WPMU DEV Plugin Suite & SUI 3 Design System — Case Study | ${NAME}`,
		description:
			'Lead product designer on SUI 3, one design system for 6 WordPress plugins. +47% Pro conversions, −43% onboarding drop-off, Smush 1M → 2M+ installs.',
		type: 'article'
	},
	'/work/ideajam-kanban-saas': {
		title: `Ideajam Kanban SaaS Redesign — Case Study | ${NAME}`,
		description:
			'Redesigned a Kanban SaaS around a clear 4-stage idea flow and a white-label design system. 5 → 3 clicks (−40% steps), zero custom enterprise requests.',
		type: 'article'
	},
	'/work/eclectic-app-design': {
		title: `Eclectic Travel App Redesign — Case Study | ${NAME}`,
		description:
			'End-to-end redesign of a travel-tour app to drive purchases and repeat use: new onboarding, seek controls, transcripts, 3D map, 3 regional markets.',
		type: 'article'
	},
	'/work/themeisle-starter-templates': {
		title: `Neve Starter Templates for Themeisle — Case Study | ${NAME}`,
		description:
			'Designed 50+ fast starter templates across 20+ niches for the Neve WordPress theme (PageSpeed 100) during its growth to 200K+ active installs.',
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
