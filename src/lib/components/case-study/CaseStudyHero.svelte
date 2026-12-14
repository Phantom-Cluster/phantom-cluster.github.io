<script lang="ts">
	import { onMount } from 'svelte';
	import { gsap } from 'gsap';
	import { roleById } from '$lib/data/profile';
	import PatternWaves from '$lib/components/ui/PatternWaves.svelte';

	interface Props {
		title: string;
		description: string;
		role: string;
		tags: string[];
		/** Real product image shown in the first screen (beside the title on lg, under it below). */
		image?: { src: string; alt: string };
		/** A = light, B = dark. Test pages can force B with ?hero=dark. */
		variant?: 'light' | 'dark';
	}

	let { title, description, role, tags, image, variant = 'light' }: Props = $props();

	// TEST HARNESS: ?hero=dark previews version B on the static page (read client-side only, prerender-safe).
	let forced = $state<'light' | 'dark' | null>(null);
	const dark = $derived((forced ?? variant) === 'dark');

	// Light-mode values are already lifted for contrast (small mono labels were neutral-400, ~2.5:1 on white).
	const LIGHT: Record<string, string> = {
		'text-neutral-900': 'text-neutral-900', 'text-neutral-800': 'text-neutral-800',
		'text-neutral-600': 'text-neutral-700', 'text-neutral-500': 'text-neutral-600',
		'text-neutral-400': 'text-neutral-600', 'text-neutral-300': 'text-neutral-400',
		'border-neutral-200': 'border-neutral-200', 'border-neutral-100': 'border-neutral-100',
		'bg-neutral-50': 'bg-neutral-50', 'bg-neutral-100': 'bg-neutral-100', 'bg-neutral-200': 'bg-neutral-200',
		'bg-white': 'bg-white', dim: 'text-neutral-600'
	};
	const DARK: Record<string, string> = {
		'text-neutral-900': 'text-white', 'text-neutral-800': 'text-neutral-100',
		'text-neutral-600': 'text-neutral-300', 'text-neutral-500': 'text-neutral-300',
		'text-neutral-400': 'text-neutral-300', 'text-neutral-300': 'text-neutral-500',
		'border-neutral-200': 'border-white/15', 'border-neutral-100': 'border-white/10',
		'bg-neutral-50': 'bg-white/5', 'bg-neutral-100': 'bg-white/10', 'bg-neutral-200': 'bg-white/20',
		'bg-white': 'bg-portfolio-base', dim: 'text-neutral-400'
	};
	const k = (token: string) => (dark ? DARK : LIGHT)[token] ?? token;

	const wpmu = roleById('wpmu-dev');
	const wpmuDates = `${wpmu.start} — ${wpmu.end}`;

	let ctx: gsap.Context;

	onMount(() => {
		const q = new URLSearchParams(window.location.search).get('hero');
		if (q === 'dark' || q === 'light') forced = q;
		const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (rm) return;

		ctx = gsap.context(() => {
			// Per-line curtain wipe on H1, then stagger everything else
			gsap.set('.cs-hero-line-inner', { yPercent: 110 });
			gsap.set('.cs-hero-eyebrow, .cs-hero-badge', { opacity: 0, y: 14 });
			gsap.set('.cs-hero-chips span', { opacity: 0, y: 12 });
			gsap.set('.cs-hero-meta-item', { opacity: 0, y: 16 });
			gsap.set('.cs-hero-ledger-cell', { opacity: 0, y: 20 });
			gsap.set('.cs-hero-desc', { opacity: 0, y: 18 });
			gsap.set('.cs-hero-tags span', { opacity: 0, y: 10 });

			gsap.timeline({ delay: 0.05 })
				.to('.cs-hero-badge', { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' })
				.to('.cs-hero-line-inner', { yPercent: 0, duration: 1.0, stagger: 0.09, ease: 'power4.out' }, '-=0.2')
				.to('.cs-hero-eyebrow', { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 0.1)
				.to('.cs-hero-chips span', { opacity: 1, y: 0, duration: 0.45, stagger: 0.055, ease: 'power3.out' }, '-=0.5')
				.to('.cs-hero-meta-item', { opacity: 1, y: 0, duration: 0.5, stagger: 0.07, ease: 'power3.out' }, '-=0.6')
				.to('.cs-hero-ledger-cell', { opacity: 1, y: 0, duration: 0.55, stagger: 0.1, ease: 'power3.out' }, '-=0.4')
				.to('.cs-hero-desc', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')
				.to('.cs-hero-tags span', { opacity: 1, y: 0, duration: 0.4, stagger: 0.045, ease: 'power2.out', clearProps: 'all' }, '-=0.45');
		});

		return () => {
			if (ctx) ctx.revert();
		};
	});
</script>

<!-- bg-white here is intentional — prevents the GSAP dark-stage bleed from inverting hero text -->
<section class="relative isolate overflow-hidden w-full {k('bg-white')} px-6 pt-[160px] md:pt-[180px] pb-28 min-h-screen flex flex-col justify-center">
	<!-- Decorative Pattern Waves background (aria-hidden, no pointer events, paused when off-screen, slowed under reduced motion).
	     Softly blurred + masked so it fades out behind the text column; scrims below guarantee body-text contrast. -->
	<div class="cs-hero-pattern absolute inset-0 -z-10 pointer-events-none" aria-hidden="true">
		{#key dark}
			<PatternWaves
				class="absolute inset-0"
				preset="terminal"
				pattern="glyph"
				wave="ripple"
				spacing={13}
				depth={0.75}
				shine={0.9}
				contrast={1.8}
				speed={0.3}
				scale={1.1}
				direction={200}
				color={dark ? '#8a8f98' : '#9ca3af'}
				opacity={dark ? 0.5 : 0.55}
				backgroundColor={dark ? '#0E0D0C' : '#ffffff'}
				fade="edges"
				fadeSize={0.5}
			/>
		{/key}
	</div>
	<div class="absolute inset-0 -z-10 pointer-events-none" aria-hidden="true">
		<div class="absolute inset-0 {dark
			? 'bg-portfolio-base/55 md:bg-transparent md:bg-gradient-to-r md:from-portfolio-base md:via-portfolio-base/70 md:to-transparent'
			: 'bg-white/55 md:bg-transparent md:bg-gradient-to-r md:from-white md:via-white/70 md:to-transparent'}"></div>
		<div class="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent {dark ? 'to-portfolio-base' : 'to-white'}"></div>
	</div>
<!-- TEST ONLY: A/B toggle, remove once a version is chosen -->
	<div class="fixed bottom-4 left-4 z-50 flex items-center gap-1 rounded-full bg-neutral-900 p-1 text-xs font-mono text-white shadow-lg" role="group" aria-label="Hero version (test)">
		<button type="button" class="rounded-full px-3 py-2 min-h-[44px] {dark ? 'text-neutral-300' : 'bg-white text-neutral-900'}" aria-pressed={!dark} onclick={() => (forced = 'light')}>A · Light</button>
		<button type="button" class="rounded-full px-3 py-2 min-h-[44px] {dark ? 'bg-white text-neutral-900' : 'text-neutral-300'}" aria-pressed={dark} onclick={() => (forced = 'dark')}>B · Dark</button>
	</div>
	<div class="max-w-7xl mx-auto w-full">

		<!-- Top meta strip -->
		<div class="flex items-center justify-between border-b {k('border-neutral-200')} pb-5 mb-12">
			<div class="cs-hero-badge relative inline-flex overflow-hidden rounded-full p-[1.5px] shadow-sm {k('bg-neutral-200')}">
				<div class="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] {dark ? 'bg-[conic-gradient(transparent_270deg,rgba(255,255,255,0.8)_360deg)]' : 'bg-[conic-gradient(transparent_270deg,rgba(0,0,0,0.75)_360deg)]'}"></div>
				<div class="inline-flex h-full w-full items-center justify-center rounded-full {k('bg-white')} px-6 py-2 relative z-10">
					<span class="text-label font-mono tracking-widest {k('text-neutral-500')} uppercase">Case Study — Dashboard &amp; Plugin Suite</span>
				</div>
			</div>
			<span class="cs-hero-badge text-label font-mono tracking-widest {k('text-neutral-600')} uppercase hidden sm:block">{wpmuDates}</span>
		</div>

		<!-- Main split: giant title left / meta right -->
		<div class="flex items-start gap-10">

			<!-- Display title -->
			<div class="flex-1 min-w-0">
				<p class="cs-hero-eyebrow text-label font-mono tracking-[0.35em] uppercase {k('text-neutral-400')} mb-5">WPMU DEV</p>
				<h1 class="text-[clamp(2.8rem,7vw,6rem)] {image ? 'lg:text-[clamp(3rem,5vw,4.75rem)]' : ''} font-black tracking-tight leading-[1.10] {k('text-neutral-900')}">
					<span class="block overflow-hidden pb-[0.08em] mb-[-0.2em]">
						<span class="cs-hero-line-inner block">Plugin Suite</span>
					</span>
					<span class="block overflow-hidden pb-[0.08em] mb-[-0.2em]">
						<span class="cs-hero-line-inner block {k('dim')}">&amp;&nbsp;Dashboard</span>
					</span>
					<span class="block overflow-hidden pb-[0.08em]">
						<span class="cs-hero-line-inner block">Overhaul.</span>
					</span>
				</h1>

				{#if image}
					<figure class="cs-hero-image lg:hidden mt-8 overflow-hidden rounded-2xl border {k('border-neutral-200')} {k('bg-neutral-50')} shadow-sm">
						<img src={image.src} alt={image.alt} loading="lazy" decoding="async" class="w-full max-h-[34vh] object-cover object-top" />
					</figure>
				{/if}

				<!-- Product chips -->
				<div class="cs-hero-chips flex flex-wrap gap-2 mt-8">
					{#each ['Smush', 'Hummingbird', 'Snapshot', 'SmartCrawl', 'Beehive', 'Dashboard'] as product}
						<span class="px-3 py-1 rounded-full {k('bg-neutral-50')} border {k('border-neutral-200')} text-label font-mono tracking-widest {k('text-neutral-500')} uppercase">{product}</span>
					{/each}
				</div>
			</div>

			{#if image}
				<figure class="cs-hero-image hidden lg:block shrink-0 w-[34%] mt-14 overflow-hidden rounded-2xl border {k('border-neutral-200')} {k('bg-neutral-50')} shadow-sm">
					<img src={image.src} alt={image.alt} loading="eager" fetchpriority="high" decoding="async" class="w-full max-h-[56vh] object-cover object-top" />
				</figure>
			{/if}

			<!-- Right meta column — visible md+ -->
			<div class="shrink-0 w-56 hidden md:flex flex-col gap-6 pt-14">
				<div class="cs-hero-meta-item">
					<span class="text-label font-mono tracking-[0.25em] {k('text-neutral-400')} uppercase block mb-1.5">Role</span>
					<span class="text-sm font-semibold {k('text-neutral-800')}">{role}</span>
				</div>
				<div class="cs-hero-meta-item">
					<span class="text-label font-mono tracking-[0.25em] {k('text-neutral-400')} uppercase block mb-1.5">Platform</span>
					<span class="text-sm font-semibold {k('text-neutral-800')}">SaaS / WordPress</span>
				</div>
				<div class="cs-hero-meta-item">
					<span class="text-label font-mono tracking-[0.25em] {k('text-neutral-400')} uppercase block mb-1.5">Products</span>
					<span class="text-sm font-semibold {k('text-neutral-800')}">6 Plugins + Dashboard</span>
				</div>
				<div class="cs-hero-meta-item">
					<span class="text-label font-mono tracking-[0.25em] {k('text-neutral-400')} uppercase block mb-1.5">Design System</span>
					<span class="text-sm font-semibold {k('text-neutral-800')}">SUI 3 Atomic</span>
				</div>
				<div class="cs-hero-meta-item pt-5 border-t {k('border-neutral-100')}">
					<div class="flex items-center gap-2 text-portfolio-accent">
						<span class="text-label font-mono tracking-widest uppercase">Scroll to explore</span>
						<svg class="w-3.5 h-3.5 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"/>
						</svg>
					</div>
				</div>
			</div>
		</div>

		<!-- 3-col key impact ledger -->
		<div class="grid grid-cols-3 border-t border-b {k('border-neutral-200')} mt-12">

			<!-- Business Impact — list of 2 key outcomes -->
			<div class="cs-hero-ledger-cell py-7 pr-4 md:pr-8 border-r {k('border-neutral-200')}">
				<span class="text-label font-mono tracking-[0.22em] {k('text-neutral-400')} uppercase block mb-2">Business Impact</span>
				<div class="flex flex-col gap-0.5">
					<span class="text-sm md:text-base font-black {k('text-neutral-900')} tracking-tight">+47% Conversions</span>
					<span class="text-sm md:text-base font-black {k('text-neutral-900')} tracking-tight">−37% Bounce Rate</span>
				</div>
			</div>

			<!-- Smush growth — before/after -->
			<div class="cs-hero-ledger-cell py-7 px-3 md:px-8 border-r {k('border-neutral-200')}">
				<span class="text-label font-mono tracking-[0.22em] {k('text-neutral-400')} uppercase block mb-2">Smush Installs</span>
				<div class="flex items-baseline gap-1.5 leading-none flex-wrap">
					<span class="text-lg md:text-xl font-black {k('text-neutral-300')} tracking-tight line-through decoration-portfolio-error">1M</span>
					<span class="text-portfolio-accent font-black text-sm md:text-base leading-none">→</span>
					<span class="text-xl md:text-2xl font-black {k('text-neutral-900')} tracking-tight">2M+</span>
				</div>
			</div>

			<!-- Plugins redesigned — list of 3 -->
			<div class="cs-hero-ledger-cell py-7 pl-3 md:pl-8">
				<span class="text-label font-mono tracking-[0.22em] {k('text-neutral-400')} uppercase block mb-2">Plugins Redesigned</span>
				<div class="flex flex-col gap-0.5">
					<span class="text-sm md:text-base font-black {k('text-neutral-900')} tracking-tight">Smush</span>
					<span class="text-sm md:text-base font-black {k('text-neutral-900')} tracking-tight">Hummingbird</span>
					<span class="text-sm md:text-base font-black {k('text-neutral-900')} tracking-tight">Snapshot</span>
				</div>
			</div>

		</div>

		<!-- Description + tags -->
		<div class="grid grid-cols-1 md:grid-cols-3 gap-10 pt-10">
			<div class="md:col-span-2">
				<p class="cs-hero-desc text-xl md:text-2xl {k('text-neutral-500')} leading-relaxed">{description}</p>
			</div>
			<div class="cs-hero-tags flex flex-wrap gap-2 content-start pt-1">
				{#each tags as tag}
					<span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono tracking-wider uppercase {k('bg-neutral-100')} border {k('border-neutral-200')} {k('text-neutral-600')}">{tag}</span>
				{/each}
			</div>
		</div>

	</div>
</section>

<style>
	/* Blur softens the glyphs so they read as texture, never as competing text; mask clears the text side. */
	.cs-hero-pattern {
		filter: blur(3px);
		transform: scale(1.03);
		-webkit-mask-image: linear-gradient(to bottom, #000 0%, rgba(0, 0, 0, 0.55) 45%, transparent 85%);
		mask-image: linear-gradient(to bottom, #000 0%, rgba(0, 0, 0, 0.55) 45%, transparent 85%);
	}
	@media (min-width: 768px) {
		.cs-hero-pattern {
			-webkit-mask-image: linear-gradient(to right, transparent 5%, rgba(0, 0, 0, 0.5) 40%, rgba(0, 0, 0, 0.8) 75%);
			mask-image: linear-gradient(to right, transparent 5%, rgba(0, 0, 0, 0.5) 40%, rgba(0, 0, 0, 0.8) 75%);
		}
	}
</style>
