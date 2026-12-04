<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import Navbar from '$lib/components/Navbar.svelte';
	// import NavbarDraft from '$lib/components/NavbarDraft.svelte'; // archived — static editorial bar draft
	// import Footer from '$lib/components/Footer.svelte'; // archived — original minimal footer
	import FooterDraft from '$lib/components/FooterDraft.svelte';
	import UpdateNoticeBar from '$lib/components/UpdateNoticeBar.svelte';
	import { page } from '$app/state';
	import { seoFor, canonicalFor, DEFAULT_OG_IMAGE } from '$lib/data/seo';
	import { UMAMI_WEBSITE_ID, UMAMI_SCRIPT_URL } from '$lib/data/analytics';
	import { beforeNavigate, afterNavigate } from '$app/navigation';
	import { fade } from 'svelte/transition';

	const seo = $derived(seoFor(page.url.pathname));
	const canonical = $derived(canonicalFor(page.url.pathname));
	import { onMount } from 'svelte';
	import Lenis from 'lenis';
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

	let { children } = $props();
	let lenis: Lenis | null = null;

	onMount(() => {
		gsap.registerPlugin(ScrollTrigger);

		// Initialize Lenis
		lenis = new Lenis({
			autoRaf: false,
		});

		// Sync Lenis with GSAP ScrollTrigger
		lenis.on('scroll', ScrollTrigger.update);

		gsap.ticker.add((time) => {
			lenis?.raf(time * 1000);
		});

		gsap.ticker.lagSmoothing(0);
	});

	beforeNavigate(() => {
		if (typeof window !== 'undefined') {
			window.scrollTo(0, 0);
		}
		if (lenis) {
			lenis.scrollTo(0, { immediate: true });
		}
	});

	afterNavigate(() => {
		if (typeof window !== 'undefined') {
			window.scrollTo(0, 0);
		}
		if (lenis) {
			lenis.scrollTo(0, { immediate: true });
		}

		requestAnimationFrame(() => {
			ScrollTrigger.refresh();
		});
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} type="image/svg+xml" />
	<link rel="apple-touch-icon" href="/favicon.svg" />
	<link rel="apple-touch-icon-precomposed" href="/favicon.svg" />
	<title>{seo.title}</title>
	<meta name="description" content={seo.description} />
	<link rel="canonical" href={canonical} />
	<meta property="og:type" content={seo.type ?? 'website'} />
	<meta property="og:site_name" content="Hitanshu Sahu" />
	<meta property="og:url" content={canonical} />
	<meta property="og:title" content={seo.title} />
	<meta property="og:description" content={seo.description} />
	<meta property="og:image" content={DEFAULT_OG_IMAGE} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={seo.title} />
	<meta name="twitter:description" content={seo.description} />
	<meta name="twitter:image" content={DEFAULT_OG_IMAGE} />
	{#if UMAMI_WEBSITE_ID}
		<script defer src={UMAMI_SCRIPT_URL} data-website-id={UMAMI_WEBSITE_ID}></script>
	{/if}
	{@html `<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@type":"Person","name":"Hitanshu Sahu","jobTitle":"Senior Product Designer","url":"https://phantom-cluster.github.io/","image":DEFAULT_OG_IMAGE,"knowsAbout":["Product design","Design systems","SaaS UX","WordPress","Figma"],"worksFor":{"@type":"Organization","name":"SomeTechWork"},"sameAs":["https://www.linkedin.com/in/phantom-cluster/","https://behance.net/phantomcluster"],"address":{"@type":"PostalAddress","addressLocality":"Kanpur","addressCountry":"IN"}})}</script>`}
</svelte:head>

<UpdateNoticeBar />
<Navbar />
<div class="min-h-screen flex flex-col bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground">
	<main class="grow {['/', '/work/wpmu-dev-dashboard', '/work/ideajam-kanban-saas', '/work/eclectic-app-design', '/work/themeisle-starter-templates', '/work/wordpress-redesign', '/work/effido-productivity-app', '/work/alt-news-concept', '/work/discord-redesign'].includes(page.url.pathname) ? '' : 'pt-20'}">
		{@render children()}
	</main>

	<FooterDraft />
</div>
