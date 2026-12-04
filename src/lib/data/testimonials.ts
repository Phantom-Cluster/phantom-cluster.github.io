export interface Testimonial {
	quote: string;
	name: string;
	role: string;
	company: string;
	/** Optional public profile link so recruiters can verify the person. */
	profileUrl?: string;
}

/**
 * Add real quotes here (ask a PM, developer or manager you worked with).
 * The section on the home page stays hidden while this list is empty.
 *
 * Example:
 * {
 *   quote: 'Hitanshu turned six inconsistent plugins into one system our devs could ship from.',
 *   name: 'Jane Doe',
 *   role: 'Product Manager',
 *   company: 'WPMU DEV',
 *   profileUrl: 'https://www.linkedin.com/in/...'
 * }
 */
export const testimonials: Testimonial[] = [];
