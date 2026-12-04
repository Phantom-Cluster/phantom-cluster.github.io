<script lang="ts">
	import FeaturedProject from "$lib/components/FeaturedProject.svelte";
	import Testimonials from '$lib/components/Testimonials.svelte';
	import StackedProjectsV2 from "$lib/components/StackedProjectsV2.svelte";
	import Chip from "$lib/components/Chip.svelte";
	import { onMount } from "svelte";
	import { afterNavigate } from "$app/navigation";
	import { gsap } from "gsap";
	import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
	import { ArrowRight } from "lucide-svelte";
	import { openNavDropdown } from "$lib/stores/navDropdown";
	import portrait from "$lib/assets/portrait.webp";
	import cubeImg from "$lib/assets/4 Cube Abstract Glass Spectrum.png";
	import gemImg from "$lib/assets/Gem Shape.png";

	// Hero element refs for GSAP entrance
	let heroBio: HTMLElement;
	let heroImage: HTMLElement;
	let heroBar: HTMLElement;

	// Spotlight — plain vars, updated via direct DOM mutation (no Svelte reactivity per frame)
	let spotlightEl: HTMLElement | undefined;
	let spX = 800, spY = 400;

	// Target coords updated on every mousemove (raw, rect-relative)
	let targetX = 800;
	let targetY = 400;

	// RAF spotlight loop — module-scope so handleMouseMove can restart it
	let rafId: number;
	let rafRunning = false;
	const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
	function startSpotlight() {
		if (rafRunning) return;
		rafRunning = true;
		const tick = () => {
			spX = lerp(spX, targetX, 0.1);
			spY = lerp(spY, targetY, 0.1);
			if (spotlightEl) spotlightEl.style.background = `radial-gradient(circle 600px at ${spX}px ${spY}px, rgba(0,0,0,0) 0%, rgba(0,0,0,0.85) 40%, #000000 70%)`;
			if (Math.abs(spX - targetX) < 0.5 && Math.abs(spY - targetY) < 0.5) {
				rafRunning = false;
				return;
			}
			rafId = requestAnimationFrame(tick);
		};
		rafId = requestAnimationFrame(tick);
	}

	const handleMouseMove = (event: MouseEvent) => {
		const rect = (
			event.currentTarget as HTMLElement
		).getBoundingClientRect();
		targetX = event.clientX - rect.left;
		targetY = event.clientY - rect.top;
		startSpotlight();
	};

	const capabilities = [
		{
			id: "001",
			title: "Product Strategy",
			desc: "Mapping user flows and technical limits with PMs and engineers before any high-fidelity design.",
		},
		{
			id: "002",
			title: "Design Systems",
			desc: "Building Figma component libraries and tokens that developers can ship from directly.",
		},
		{
			id: "003",
			title: "SaaS Interface Design",
			desc: "Structuring complex data into clean, accessible user interfaces focused on retention and usability.",
		},
		{
			id: "004",
			title: "WordPress Products",
			desc: "Designing Gutenberg blocks, Elementor layouts, and fast starter templates.",
		},
		{
			id: "005",
			title: "Motion & Interaction",
			desc: "Prototyping motion that shows users what changed and makes the product feel faster.",
		},
		{
			id: "006",
			title: "AI-Assisted Workflows",
			desc: "Using tools like Vertex AI and Google Stitch to explore ideas and prototype faster.",
		},
		{
			id: "007",
			title: "Conversion Optimization",
			desc: "Reducing friction in critical user onboarding paths and operational dashboards.",
		},
	];

	let workSectionRef: HTMLElement;
	let leftGlassWrapper: HTMLElement;
	let rightGlassWrapper: HTMLElement;

	// Metric count-up element refs
	let metric1El: HTMLElement;
	let metric2El: HTMLElement;
	let metric3El: HTMLElement;

	onMount(() => {
		gsap.registerPlugin(ScrollTrigger);
		const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		// ── Glass asset ambient bobbing ──────────────────────────────────────────
		if (!rm) gsap.to('.glass-asset', {
			y: 12, rotation: 4, duration: 4.5, yoyo: true, repeat: -1,
			ease: 'sine.inOut', stagger: 0.5,
			scrollTrigger: {
				trigger: '#projects', start: 'top bottom', end: 'bottom top',
				toggleActions: 'play pause resume pause',
			},
		});

		// ── Mouse parallax on glass wrappers (GPU: transform only) ──────────────
		const onParallax = (e: MouseEvent) => {
			if (!workSectionRef) return;
			const rect = workSectionRef.getBoundingClientRect();
			const xPos = (e.clientX - rect.left - rect.width / 2) / rect.width;
			const yPos = (e.clientY - rect.top - rect.height / 2) / rect.height;
			gsap.to(leftGlassWrapper, { x: -xPos * 40, y: -yPos * 40, duration: 1, ease: 'power2.out' });
			gsap.to(rightGlassWrapper, { x: xPos * 50, y: yPos * 50, duration: 1, ease: 'power2.out' });
		};
		workSectionRef?.addEventListener('mousemove', onParallax);


		if (!rm) {
			// ── Hero entrance — Awwwards curtain wipe per line ──────────────────
			// Use gsap.set() to establish known initial states explicitly, then
			// gsap.to() to animate to known targets. This avoids the gsap.from()
			// immediateRender race where ScrollTrigger.refresh() can fire between
			// the "record to-value" and "apply from-state" steps, causing GSAP to
			// record opacity:0 as the to-value and animate from 0→0 (invisible forever).
			gsap.set('.hero-line-inner', { yPercent: 110 });
			gsap.set('.hero-sub-inner',  { yPercent: 110 });
			gsap.set('.hero-available',  { opacity: 0, y: 10 });
			if (heroBio)   gsap.set(heroBio,   { opacity: 0, y: 18 });
			if (heroImage) gsap.set(heroImage,  { opacity: 0, scale: 0.96 });
			if (heroBar)   gsap.set(heroBar,    { opacity: 0, y: 12 });
			gsap.set('.hero-cta', { opacity: 0, y: 14 });

			gsap.timeline({ delay: 0.1 })
				.to('.hero-line-inner', { yPercent: 0,  duration: 1.0, stagger: 0.09, ease: 'power4.out' })
				.to('.hero-sub-inner',  { yPercent: 0,  duration: 0.75, ease: 'power3.out' }, '-=0.55')
				.to('.hero-available',  { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, '-=0.4')
				.to(heroBio,            { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' }, '-=0.35')
				.to('.hero-cta',        { opacity: 1, y: 0, duration: 0.55, stagger: 0.08, ease: 'power3.out' }, '-=0.4')
				.to(heroImage,          { opacity: 1, scale: 1, duration: 1.0, ease: 'power3.out' }, 0.25)
				.to(heroBar,            { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, '-=0.3');

			// Helpers — set() establishes known initial state; to() targets explicit values.
			// gsap.from() with immediateRender records the "to" value at creation time.
			// A ScrollTrigger.refresh() or reflow can cause GSAP to re-read the from-state
			// (e.g. opacity:0) as the to-value, making the animation play 0→0 (invisible forever).
			const curtain = (sel: string, trigger: string | Element, start = 'top 82%') => {
				gsap.set(sel, { yPercent: 110 });
				return gsap.to(sel, { yPercent: 0, duration: 0.85, stagger: 0.07, ease: 'power4.out',
					scrollTrigger: { trigger, start, once: true } });
			};

			const fadeUp = (sel: string | Element, trigger: string | Element) => {
				gsap.set(sel, { opacity: 0, y: 22 });
				return gsap.to(sel, { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out',
					scrollTrigger: { trigger, start: 'top 80%', once: true } });
			};

			// ── Studio / System Architecture ──────────────────────────────────
			gsap.set('.studio-chip', { opacity: 0, y: 16 });
			gsap.to('.studio-chip', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out',
				scrollTrigger: { trigger: '#studio', start: 'top 85%', once: true } });
			curtain('.studio-line-inner', '#studio h2');
			fadeUp('#studio p.text-lg', '#studio h2');
			gsap.set('#studio li', { opacity: 0, y: 18 });
			gsap.to('#studio li', { opacity: 1, y: 0, duration: 0.55, stagger: 0.1, ease: 'power3.out',
				scrollTrigger: { trigger: '#studio ul', start: 'top 80%', once: true } });
			fadeUp('.metrics-card', '#studio');

			// ── Metrics count-up — expo.out with decimal precision for premium feel ──
			const countUps = [
				{ el: metric1El, target: 7,  decimals: 0, suffix: '+',  finalText: '7+'   },
				{ el: metric2El, target: 2,  decimals: 1, suffix: 'M+', finalText: '2M+'  },
				{ el: metric3El, target: 50, decimals: 0, suffix: '+',  finalText: '50+'  },
			];
			countUps.forEach(({ el, target, decimals, suffix, finalText }, i) => {
				if (!el) return;
				const proxy = { val: 0 };
				el.textContent = (0).toFixed(decimals) + suffix;
				gsap.to(proxy, {
					val: target,
					duration: 2.4,
					delay: i * 0.2,
					ease: 'expo.out',
					onUpdate() { el.textContent = proxy.val.toFixed(decimals) + suffix; },
					onComplete() { el.textContent = finalText; },
					scrollTrigger: { trigger: '.metrics-card', start: 'top 80%', once: true },
				});
			});

			// ── Bridging The Gap ──────────────────────────────────────────────
			curtain('.bridging-line-inner', '.bridging-section', 'top 78%');
			gsap.set('.bridging-sub', { opacity: 0, y: 18 });
			gsap.to('.bridging-sub', { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out',
				scrollTrigger: { trigger: '.bridging-section', start: 'top 72%', once: true } });

			// ── Concepts & Explorations ───────────────────────────────────────
			gsap.set('.concepts-chip', { opacity: 0, y: 16 });
			gsap.to('.concepts-chip', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out',
				scrollTrigger: { trigger: '.concepts-section', start: 'top 85%', once: true } });
			curtain('.concepts-line-inner', '.concepts-section', 'top 80%');
			gsap.set('.concepts-sub', { opacity: 0, y: 16 });
			gsap.to('.concepts-sub', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out',
				scrollTrigger: { trigger: '.concepts-section', start: 'top 74%', once: true } });
			gsap.set('.concept-card', { opacity: 0, y: 28 });
			gsap.to('.concept-card', { opacity: 1, y: 0, duration: 0.55, stagger: 0.08, ease: 'power3.out',
				scrollTrigger: { trigger: '.concepts-section', start: 'top 78%', once: true } });

			// ── Capabilities ──────────────────────────────────────────────────
			gsap.set('.caps-chip', { opacity: 0, y: 16 });
			gsap.to('.caps-chip', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out',
				scrollTrigger: { trigger: '#capabilities', start: 'top 85%', once: true } });
			curtain('.caps-heading-inner', '#capabilities', 'top 80%');
			gsap.set('.caps-desc', { opacity: 0, y: 20 });
			gsap.to('.caps-desc', { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out',
				scrollTrigger: { trigger: '#capabilities', start: 'top 75%', once: true } });
			gsap.set('.cap-row', { opacity: 0, y: 18 });
			gsap.to('.cap-row', { opacity: 1, y: 0, duration: 0.5, stagger: 0.07, ease: 'power3.out',
				scrollTrigger: { trigger: '#capabilities .border-t', start: 'top 80%', once: true } });

			// ── Contact section ───────────────────────────────────────────────
			gsap.set('.contact-chip', { opacity: 0, y: 16 });
			gsap.to('.contact-chip', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out',
				scrollTrigger: { trigger: '#contact', start: 'top 85%', once: true } });
			curtain('.contact-line-inner', '#contact', 'top 80%');
			gsap.set('.contact-desc', { opacity: 0, y: 20 });
			gsap.to('.contact-desc', { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out',
				scrollTrigger: { trigger: '#contact', start: 'top 75%', once: true } });
			gsap.set('.contact-card', { opacity: 0, y: 24 });
			gsap.to('.contact-card', { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out',
				scrollTrigger: { trigger: '#contact .grid', start: 'top 85%', once: true } });
		}

		// Refresh after fonts load — handles reflow from custom font metrics.
		document.fonts.ready.then(() => ScrollTrigger.refresh());

		mounted = true;
		return () => {
			mounted = false;
			cancelAnimationFrame(rafId);
			clearTimeout(refreshTimer);
			workSectionRef?.removeEventListener('mousemove', onParallax);
			ScrollTrigger.getAll().forEach(t => t.kill());
		};
	});

	// afterNavigate fires after every SPA transition including initial load.
	// Delay past the hero animation (~2.1s) so the refresh doesn't cause a
	// visible flash while the hero curtain wipe is mid-play.
	// The mounted guard ensures we don't refresh after navigating away.
	let mounted = false;
	let refreshTimer: ReturnType<typeof setTimeout>;
	afterNavigate(() => {
		clearTimeout(refreshTimer);
		refreshTimer = setTimeout(() => {
			if (mounted) ScrollTrigger.refresh();
		}, 2400);
	});
</script>

<!-- ═══════════════════════════════════════════════════════════
     EDITORIAL HERO
     Layout: 12-col grid · fluid nameplate · greyscale portrait
     ══════════════════════════════════════════════════════════ -->
<section
	onmousemove={handleMouseMove}
	data-theme="dark"
	aria-label="Hero"
	class="relative min-h-[100svh] lg:h-[100svh] w-full overflow-hidden bg-black flex flex-col justify-between"
>
	<!-- ─── Video Background (full-width, edge-to-edge) ──────────────────── -->
	<div
		class="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-black"
	>
		<!-- High-Contrast Blended Video: screen burns black away, orange nodes punch through -->
		<video
			autoplay
			loop
			muted
			playsinline
			preload="metadata"
			aria-hidden="true"
			class="absolute min-w-full min-h-full object-cover opacity-70 mix-blend-screen contrast-125 brightness-110 grayscale"
		>
			<source src="/videos/hero-background.mp4" type="video/mp4" />
		</video>
	</div>

	<!-- Dynamic spotlight vignette — direct DOM mutation via RAF, no Svelte reactivity per frame -->
	<div
		bind:this={spotlightEl}
		class="absolute inset-0 z-[1] pointer-events-none"
		style="background: radial-gradient(circle 600px at 800px 400px, rgba(0,0,0,0) 0%, rgba(0,0,0,0.85) 40%, #000000 70%);"
	></div>

	<!-- ─── Content wrapper (constrained) ───────────────────────────────── -->
	<div
		class="relative z-10 flex-1 flex flex-col justify-center max-w-[1320px] mx-auto w-full px-5 sm:px-6 md:px-8 pt-20 sm:pt-24 md:pt-28 lg:pt-20 pb-4 lg:pb-0"
	>
		<!-- 12-col primary grid -->
		<div
			class="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-8 items-center w-full"
		>
			<!-- Left col · span 9 · three-tier nameplate -->
			<div class="col-span-1 md:col-span-12 lg:col-span-9 flex flex-col justify-center items-center text-center lg:items-start lg:text-left mx-auto lg:mx-0 max-w-3xl lg:max-w-none">
				<div class="relative z-20 flex flex-col justify-center items-center text-center lg:items-start lg:text-left w-full">
					<h1
						class="leading-[0.88] tracking-tighter font-medium text-white select-none"
						style="font-size: clamp(2.5rem, 6.5vw + 0.5rem, 9.5rem);"
					>
						<span class="hero-line block overflow-hidden"><span class="hero-line-inner block">Hitanshu</span></span>
						<span class="hero-line block overflow-hidden"><span class="hero-line-inner block">Sahu.</span></span>
					</h1>

					<h2
						class="text-neutral-300 font-normal tracking-tight mt-4 sm:mt-6 overflow-hidden"
						style="font-size: clamp(1.1rem, 1.8vw + 0.6rem, 2.25rem);"
					>
						<span class="hero-sub-inner block">Senior Product Designer.</span>
					</h2>

					<div class="hero-available flex items-center justify-center lg:justify-start gap-2 mt-4 sm:mt-5">
						<span class="relative flex h-2 w-2" aria-hidden="true">
							<span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
							<span class="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span>
						</span>
						<span class="text-label sm:text-label font-mono tracking-widest text-green-400/80 uppercase">Open to full-time Senior Product Designer roles</span>
					</div>

					<p
						bind:this={heroBio}
						class="w-full text-neutral-400 mt-4 sm:mt-5 text-base sm:text-lg font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0"
					>
						Senior Product Designer for SaaS products and design
						systems. 7 years shipping at WPMU DEV and Themeisle —
						including SUI 3, the design system behind 6 WordPress
						plugins used on 2M+ sites.
					</p>

					<div class="flex flex-col sm:flex-row justify-center lg:justify-start gap-3 mt-6 sm:mt-8 w-full sm:w-auto">
						<button
							type="button"
							onclick={() => openNavDropdown.set('projects')}
							class="hero-cta inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 bg-white text-black rounded-full text-xs sm:text-sm font-bold tracking-wide hover:bg-neutral-100 transition-all duration-200 active:scale-95 shadow-lg shadow-black/30"
						>
							View Work
							<ArrowRight class="size-3.5" />
						</button>
						<a
							href="/Hitanshu_Sahu___Resume_Aug_Updated.pdf"
							target="_blank"
							rel="noopener noreferrer"
							class="hero-cta inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 border border-white/20 text-white rounded-full text-xs sm:text-sm font-bold tracking-wide hover:border-white/50 hover:bg-white/5 transition-all duration-200"
						>
							Download Resume
							<svg class="size-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
							</svg>
						</a>
					</div>
				</div>
			</div>

			<!-- Right col · span 3 · greyscale portrait — desktop only (lg:flex) -->
			<div
				class="hidden lg:flex col-span-1 lg:col-span-3 justify-end"
			>
				<div
					bind:this={heroImage}
					class="w-full max-w-[260px] aspect-[3/4] relative"
				>
					<img
						src={portrait}
						alt="Hitanshu Sahu — Product Designer"
						fetchpriority="high"
						decoding="async"
						class="w-full h-full object-cover rounded-2xl grayscale brightness-75 hover:grayscale-0 hover:brightness-100 transition-all duration-500 relative z-20"
					/>
				</div>
			</div>
		</div>
	</div>

	<!-- ─── Pinned Utility Bar ──────────────────────────────────────────── -->
	<div
		class="relative z-20 w-full max-w-[1320px] mx-auto px-4 sm:px-6 md:px-8 pb-3 sm:pb-5 md:pb-6 mt-auto"
	>
		<div class="border-t border-white/10 pt-3 sm:pt-4">
			<!-- Utility chips · content-hugging flex row -->
			<div
				bind:this={heroBar}
				class="w-full flex flex-col sm:flex-row flex-wrap justify-center items-center gap-2 sm:gap-2.5 lg:gap-3.5 text-center"
			>
				<Chip theme="dark" spin="glow" class="w-auto max-w-full" innerClass="px-3.5 py-1.5 sm:px-4 sm:py-2 lg:px-5 lg:py-2.5">
					<span class="text-label sm:text-label lg:text-label font-mono uppercase tracking-wider text-neutral-400 group-hover:text-white transition-colors duration-200">Core: Figma, Design Systems, SaaS</span>
				</Chip>

				<Chip theme="dark" spin="glow" class="w-auto max-w-full" innerClass="px-3.5 py-1.5 sm:px-4 sm:py-2 lg:px-5 lg:py-2.5">
					<span class="text-label sm:text-label lg:text-label font-mono uppercase tracking-wider text-neutral-400 group-hover:text-white transition-colors duration-200">Specialization: SaaS, Dashboards &amp; Atomic Systems</span>
				</Chip>

				<Chip theme="dark" spin="glow" class="w-auto max-w-full" innerClass="px-3.5 py-1.5 sm:px-4 sm:py-2 lg:px-5 lg:py-2.5">
					<span class="text-label sm:text-label lg:text-label font-mono uppercase tracking-wider text-neutral-400 group-hover:text-white transition-colors duration-200">7+ Years Designing SaaS & WordPress Products</span>
				</Chip>
			</div>
		</div>
	</div>
</section>

<!-- (01) ABOUT SPLIT SECTION (Light Section) -->
<!-- (01) CREATIVE SPECIALIST SECTION (Light Section) -->
<section
	id="studio"
	aria-label="How I work"
	data-theme="light"
	class="bg-[#F4F0E8] border-t border-neutral-200/50"
>
	<div
		class="w-full max-w-[1320px] mx-auto px-6 py-14 sm:py-20 lg:py-24 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center"
	>
		<div class="md:col-span-7 lg:col-span-7 flex flex-col space-y-8">
			<div>
				<div
					class="studio-chip mb-8 relative inline-flex overflow-hidden rounded-full p-[1.5px] shadow-sm bg-neutral-200"
				>
					<div
						class="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(transparent_270deg,rgba(0,0,0,0.75)_360deg)]"
					></div>
					<div
						class="inline-flex h-full w-full items-center justify-center rounded-full bg-white px-6 py-2 relative z-10"
					>
						<span
							class="text-label font-mono tracking-widest text-neutral-400 uppercase"
							>HOW I WORK</span
						>
					</div>
				</div>
				<h2
					class="font-black tracking-tight text-black mb-6 leading-[1.05]"
					style="font-size: clamp(1.6rem, 2vw + 0.75rem, 2.5rem);"
				>
					<span class="studio-line block overflow-hidden"><span class="studio-line-inner block">Design systems and SaaS interfaces</span></span>
					<span class="studio-line block overflow-hidden"><span class="studio-line-inner block"><span class="shimmer-light">that developers can actually ship.</span></span></span>
				</h2>
				<p class="text-lg text-neutral-600 leading-relaxed">
					I design with the build in mind. For 7 years I've worked
					inside product teams like WPMU DEV and Themeisle, turning
					technical limits into clear, accessible design systems.
				</p>
			</div>

			<ul class="space-y-6">
				<li class="flex items-start gap-4">
					<div class="relative flex h-3 w-3 mt-1.5 flex-shrink-0">
						<span
							class="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60"
							style="animation-delay: 0ms;"
						></span>
						<span
							class="relative inline-flex rounded-full h-3 w-3 bg-primary"
						></span>
					</div>
					<span class="text-neutral-600 text-lg leading-snug">
						<strong class="font-semibold text-black tracking-tight"
							>Atomic Design:</strong
						>
						Reusable component libraries built on tokens.
					</span>
				</li>

				<li class="flex items-start gap-4">
					<div class="relative flex h-3 w-3 mt-1.5 flex-shrink-0">
						<span
							class="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60"
							style="animation-delay: 300ms;"
						></span>
						<span
							class="relative inline-flex rounded-full h-3 w-3 bg-primary"
						></span>
					</div>
					<span class="text-neutral-600 text-lg leading-snug">
						<strong class="font-semibold text-black tracking-tight"
							>WordPress &amp; Gutenberg:</strong
						>
						Simpler editor workflows for site builders.
					</span>
				</li>

				<li class="flex items-start gap-4">
					<div class="relative flex h-3 w-3 mt-1.5 flex-shrink-0">
						<span
							class="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60"
							style="animation-delay: 600ms;"
						></span>
						<span
							class="relative inline-flex rounded-full h-3 w-3 bg-primary"
						></span>
					</div>
					<span class="text-neutral-600 text-lg leading-snug">
						<strong class="font-semibold text-black tracking-tight"
							>Frontend Handoff:</strong
						>
						Token names that match the code, so nothing gets lost.
					</span>
				</li>
			</ul>
		</div>

		<div class="md:col-span-5 lg:col-span-5 flex items-center">
			<div
				class="metrics-card bg-[#0a0a0a] rounded-[2rem] p-6 sm:p-7 lg:p-10 w-full flex flex-col justify-center space-y-6 lg:space-y-8 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.15)]"
			>
				<p
					class="text-xs font-mono tracking-widest text-portfolio-success uppercase"
				>
					Metrics &amp; Impact
				</p>

				<div>
					<h3
						bind:this={metric1El}
						class="text-4xl sm:text-5xl lg:text-7xl font-bold text-white tracking-tighter leading-none mb-1 tabular-nums"
					>
						7+
					</h3>
					<p
						class="text-xs lg:text-base font-medium tracking-wider lg:tracking-widest text-neutral-400 uppercase"
					>
						Years in Product Design
					</p>
				</div>

				<div>
					<h3
						bind:this={metric2El}
						class="text-4xl sm:text-5xl lg:text-7xl font-bold text-white tracking-tighter leading-none mb-1 tabular-nums"
					>
						2M+
					</h3>
					<p
						class="text-xs lg:text-base font-medium tracking-wider lg:tracking-widest text-neutral-400 uppercase"
					>
						Active Plugin Users
					</p>
				</div>

				<div>
					<h3
						bind:this={metric3El}
						class="text-4xl sm:text-5xl lg:text-7xl font-bold text-white tracking-tighter leading-none mb-1 tabular-nums"
					>
						50+
					</h3>
					<p
						class="text-xs lg:text-base font-medium tracking-wider lg:tracking-widest text-neutral-400 uppercase"
					>
						Starter Templates Completed
					</p>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- UNIFIED WORK SECTION (Bridging The Gap + Real Teams combined) -->
<section
	id="projects"
	aria-label="Selected Work"
	bind:this={workSectionRef}
	class="relative w-full overflow-hidden bg-[#F4F0E8] border-t border-black/[0.06]"
>
	<!-- ── Combined heading ─────────────────────────────────────────────── -->
	<div class="bridging-section relative w-full max-w-[1320px] mx-auto px-6 text-center z-10 pt-24 pb-16">

		<!-- Eyebrow -->
		<div class="inline-flex items-center gap-3 mb-14">
			<span class="text-label font-mono tracking-[0.28em] text-neutral-500 uppercase">Client Work</span>
			<span class="h-px w-8 bg-black/20"></span>
			<span class="text-label font-mono tracking-[0.28em] text-neutral-500 uppercase">Design &amp; Frontend</span>
		</div>

		<!-- Floating glass objects with GSAP parallax -->
		<div
			bind:this={leftGlassWrapper}
			class="hidden md:block absolute md:left-4 lg:left-12 top-1/2 -translate-y-1/2 w-20 md:w-28 pointer-events-none"
			style="will-change: transform;"
		>
			<img src={cubeImg} alt="Glass Cube" class="glass-asset w-full h-auto drop-shadow-2xl" />
		</div>
		<div
			bind:this={rightGlassWrapper}
			class="hidden md:block absolute md:right-4 lg:right-12 top-1/3 w-16 md:w-24 pointer-events-none"
			style="will-change: transform;"
		>
			<img src={gemImg} alt="Glass Gem" class="glass-asset w-full h-auto drop-shadow-2xl" />
		</div>

		<!-- Combined heading -->
		<h2
			class="font-black tracking-tighter leading-[0.92] text-[#111] relative z-10"
			style="font-size: clamp(2.25rem, 4.5vw, 5rem);"
		>
			<span class="bridging-line block overflow-hidden"><span class="bridging-line-inner block">DESIGN THAT SHIPS</span></span>
			<span class="bridging-line block overflow-hidden"><span class="bridging-line-inner block">WITH <span class="shimmer-light">REAL TEAMS.</span></span></span>
		</h2>

		<p class="bridging-sub mt-8 text-lg md:text-xl text-neutral-500 font-medium max-w-xl mx-auto leading-relaxed relative z-10">
			7 years turning designs into shipped products — with
			6 real teams, from startups to plugins on 2M+ sites.
		</p>
	</div>

	<!-- ── Dual marquee — full bleed ─────────────────────────────────────── -->
	<p class="sr-only">Teams: WPMU DEV, Themeisle, Ideajam, Eclectic, Searchmetrics, SomeTechWork.</p>
	<div
		class="overflow-hidden select-none"
		style="mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent); -webkit-mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);"
	>
		<div class="border-y border-black/[0.07] py-6">
			<div class="comb-scroll-l flex items-center gap-12 whitespace-nowrap" aria-hidden="true">
				{#each [...['WPMU DEV','Themeisle','Ideajam','Eclectic','Searchmetrics','SomeTechWork'],...['WPMU DEV','Themeisle','Ideajam','Eclectic','Searchmetrics','SomeTechWork'],...['WPMU DEV','Themeisle','Ideajam','Eclectic','Searchmetrics','SomeTechWork'],...['WPMU DEV','Themeisle','Ideajam','Eclectic','Searchmetrics','SomeTechWork']] as name}
					<span class="font-black tracking-[-0.02em] text-black leading-none" style="font-size: clamp(1.4rem, 2.4vw, 2.1rem);">{name}</span>
					<span class="w-[5px] h-[5px] rounded-full bg-black/20 shrink-0"></span>
				{/each}
			</div>
		</div>
		<div class="border-b border-black/[0.07] py-6">
			<div class="comb-scroll-r flex items-center gap-12 whitespace-nowrap" aria-hidden="true">
				{#each [...['Product Design','Template Design','UI/UX Design','Product Design','Brand & Motion','Product & Frontend'],...['Product Design','Template Design','UI/UX Design','Product Design','Brand & Motion','Product & Frontend'],...['Product Design','Template Design','UI/UX Design','Product Design','Brand & Motion','Product & Frontend'],...['Product Design','Template Design','UI/UX Design','Product Design','Brand & Motion','Product & Frontend']] as role}
					<span class="font-normal tracking-tight text-black/30 leading-none" style="font-size: clamp(1.4rem, 2.4vw, 2.1rem);">{role}</span>
					<span class="w-[5px] h-[5px] rounded-full bg-black/12 shrink-0"></span>
				{/each}
			</div>
		</div>
	</div>

	<!-- ── Stat cards ─────────────────────────────────────────────────────── -->
	<div class="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-10 mt-12 sm:mt-16">
		<div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
			{#each [
				{ value: '2M+', label: 'Users Impacted'    },
				{ value: '+47%', label: 'Conversion Uplift' },
				{ value: '50+', label: 'Templates Shipped' },
				{ value: '−37%', label: 'Bounce Rate Drop' },
			] as stat}
				<div class="bg-[#111] rounded-2xl px-4 py-5 sm:px-6 sm:py-7 lg:px-8 lg:py-8 flex flex-col gap-3 sm:gap-5 min-w-0 overflow-hidden">
					<span class="text-[1.75rem] sm:text-[2.25rem] lg:text-[2.75rem] font-black tracking-tighter text-white leading-none tabular-nums truncate">{stat.value}</span>
					<span class="text-label font-mono tracking-[0.08em] sm:tracking-[0.18em] text-white/50 uppercase leading-snug">{stat.label}</span>
				</div>
			{/each}
		</div>
	</div>

	<!-- ── Footer meta bar ───────────────────────────────────────────────── -->
	<div class="max-w-[1320px] mx-auto px-6 lg:px-10 mt-10 mb-6">
		<div class="border-t border-black/[0.08] pt-7 flex flex-wrap items-center justify-center md:justify-between gap-4 md:gap-0 text-center md:text-left">
			<span class="text-label font-mono tracking-[0.22em] text-neutral-400 uppercase">6 Production Teams</span>
			<span class="hidden md:block w-px h-4 bg-black/15"></span>
			<span class="text-label font-mono tracking-[0.22em] text-neutral-400 uppercase">7+ Years Embedded</span>
			<span class="hidden md:block w-px h-4 bg-black/15"></span>
			<span class="text-label font-mono tracking-[0.22em] text-neutral-400 uppercase">Product, Design &amp; Frontend</span>
		</div>
	</div>

	<!-- ── Case Study Highlight ──────────────────────────────────────────── -->
	<div class="w-full max-w-[1320px] mx-auto px-6 relative z-30 mt-16 mb-16">
		<div class="text-center mb-8 flex justify-center">
			<div
				class="relative inline-flex overflow-hidden rounded-full p-[1.5px] shadow-sm bg-neutral-200"
			>
				<div
					class="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(transparent_270deg,rgba(0,0,0,0.75)_360deg)]"
				></div>
				<div
					class="inline-flex h-full w-full items-center justify-center rounded-full bg-white px-6 py-2 relative z-10"
				>
					<span
						class="text-label font-mono tracking-widest text-neutral-400 uppercase"
						>CASE STUDY HIGHLIGHT</span
					>
				</div>
			</div>
		</div>

		<FeaturedProject />
	</div>
</section>

<!-- (02) FEATURED PROJECTS SECTION -->
<StackedProjectsV2 />

<!-- (03) CONCEPTS & EXPLORATIONS -->
<section class="concepts-section bg-[#0a0a0b] py-16 sm:py-20 lg:py-28 px-6 border-t border-white/5">
	<div class="max-w-[1320px] mx-auto">

		<!-- Header -->
		<div class="mb-16">
			<Chip theme="dark" spin="always" class="concepts-chip mb-6" innerClass="px-6 py-2">
				<span class="text-label font-mono tracking-widest text-neutral-400 uppercase">Concepts That Got Me Hired</span>
			</Chip>
			<h2 class="font-black tracking-tight text-white leading-[0.95] mt-6" style="font-size: clamp(2.25rem, 4vw + 1rem, 4rem);">
				<span class="concepts-line block overflow-hidden"><span class="concepts-line-inner block">Concepts that</span></span>
				<span class="concepts-line block overflow-hidden"><span class="concepts-line-inner block"><span class="shimmer-dark">got me hired.</span></span></span>
			</h2>
			<p class="concepts-sub text-sm text-neutral-500 max-w-[48ch] leading-relaxed mt-5">
				Self-initiated concepts — three of them opened the doors to Themeisle and WPMU DEV.
			</p>
		</div>

		<!-- Grid -->
		<div class="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5 border border-white/5 rounded-3xl overflow-hidden">

			<!-- Card 2 — Effido -->
			<div role="link" tabindex="0" onclick={() => window.location.href='/work/effido-productivity-app'} onkeydown={(e) => e.key === 'Enter' && (window.location.href='/work/effido-productivity-app')} class="concept-card group relative flex flex-col p-8 bg-[#0a0a0b] hover:bg-[#0a1a14] transition-colors duration-300 min-h-[300px] cursor-pointer overflow-hidden">
				<div class="absolute top-0 left-0 w-[3px] h-full bg-[#10b981] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
				<div class="absolute -top-8 -right-8 w-44 h-44 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" style="background: radial-gradient(circle, rgba(16,185,129,0.35) 0%, transparent 70%); filter: blur(28px);" aria-hidden="true"></div>
				<div class="flex flex-col gap-3 flex-1 relative z-10">
					<div class="flex items-center gap-2">
						<span class="px-2 py-0.5 rounded-full bg-[#10b981]/15 border border-[#10b981]/25 text-label font-mono tracking-widest text-[#34d399] uppercase">Concept</span>
						<span class="text-label font-mono text-neutral-600">2021</span>
					</div>
					<h3 class="text-2xl md:text-3xl font-black tracking-tight text-white leading-tight group-hover:text-[#34d399] transition-colors duration-200">Effido<br/>Productivity App</h3>
					<p class="text-xs text-neutral-500 leading-relaxed mt-1">A 3-layer focus-first task model — Now / Today / Later — built around cognitive load reduction. Helped land my role at WPMU DEV.</p>
				</div>
				<div class="mt-6 flex flex-col gap-3 relative z-10">
					<div class="flex flex-wrap gap-1.5">
						{#each ['Mobile App', 'Productivity', 'Focus UX'] as tag}
							<span class="px-2 py-0.5 rounded-full bg-white/5 text-label font-mono text-neutral-500 border border-white/5">{tag}</span>
						{/each}
					</div>
					<div class="flex items-center gap-4">
						<span class="flex items-center gap-1 text-label font-mono text-neutral-500 group-hover:text-white transition-colors">View case <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg></span>
						<a href="https://www.behance.net/gallery/114922057/Effido-(Productivity-App)" target="_blank" rel="noopener noreferrer" onclick={(e) => e.stopPropagation()} class="flex items-center gap-1 text-label font-mono text-[#10b981]/60 hover:text-[#34d399] transition-colors">Behance ↗</a>
					</div>
				</div>
			</div>

			<!-- Card 5 — Spotify -->
			<div role="link" tabindex="0" onclick={() => window.location.href='/work/spotify-redesign'} onkeydown={(e) => e.key === 'Enter' && (window.location.href='/work/spotify-redesign')} class="concept-card group relative flex flex-col p-8 bg-[#0a0a0b] hover:bg-[#071a0d] transition-colors duration-300 min-h-[300px] cursor-pointer overflow-hidden">
				<div class="absolute top-0 left-0 w-[3px] h-full bg-[#1DB954] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
				<div class="absolute -top-8 -right-8 w-44 h-44 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" style="background: radial-gradient(circle, rgba(29,185,84,0.35) 0%, transparent 70%); filter: blur(28px);" aria-hidden="true"></div>
				<div class="flex flex-col gap-3 flex-1 relative z-10">
					<div class="flex items-center gap-2">
						<span class="px-2 py-0.5 rounded-full bg-[#1DB954]/15 border border-[#1DB954]/25 text-label font-mono tracking-widest text-[#1DB954] uppercase">Concept</span>
						<span class="text-label font-mono text-neutral-600">2018</span>
					</div>
					<h3 class="text-2xl md:text-3xl font-black tracking-tight text-white leading-tight group-hover:text-[#1DB954] transition-colors duration-200">Spotify<br/>Redesign Concept</h3>
					<p class="text-xs text-neutral-500 leading-relaxed mt-1">Reimagined the core listening interface — now-playing hierarchy, queue management, and session-contextual playlist browsing. Led to my role at Themeisle.</p>
				</div>
				<div class="mt-6 flex flex-col gap-3 relative z-10">
					<div class="flex flex-wrap gap-1.5">
						{#each ['Music App', 'Interaction Design', 'UI Design'] as tag}
							<span class="px-2 py-0.5 rounded-full bg-white/5 text-label font-mono text-neutral-500 border border-white/5">{tag}</span>
						{/each}
					</div>
					<div class="flex items-center gap-4">
						<span class="flex items-center gap-1 text-label font-mono text-neutral-500 group-hover:text-white transition-colors">View case <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg></span>
						<a href="https://www.behance.net/gallery/79737225/Spotify-Re-Design-Concept" target="_blank" rel="noopener noreferrer" onclick={(e) => e.stopPropagation()} class="flex items-center gap-1 text-label font-mono text-[#1DB954]/60 hover:text-[#1DB954] transition-colors">Behance ↗</a>
					</div>
				</div>
			</div>

			<!-- Card 6 — Discord (odd last card → full width) -->
			<div role="link" tabindex="0" onclick={() => window.location.href='/work/discord-redesign'} onkeydown={(e) => e.key === 'Enter' && (window.location.href='/work/discord-redesign')} class="concept-card group relative flex flex-col md:flex-row md:items-center md:gap-16 p-8 bg-[#0a0a0b] hover:bg-[#0e0d1f] transition-colors duration-300 min-h-[300px] cursor-pointer overflow-hidden md:col-span-2">
				<div class="absolute top-0 left-0 w-[3px] h-full bg-[#5865f2] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
				<div class="absolute -top-8 -right-8 w-64 h-64 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" style="background: radial-gradient(circle, rgba(88,101,242,0.35) 0%, transparent 70%); filter: blur(40px);" aria-hidden="true"></div>
				<div class="flex flex-col gap-3 flex-1 relative z-10">
					<div class="flex items-center gap-2">
						<span class="px-2 py-0.5 rounded-full bg-[#5865f2]/15 border border-[#5865f2]/25 text-label font-mono tracking-widest text-[#818cf8] uppercase">Concept</span>
						<span class="text-label font-mono text-neutral-600">2021</span>
					</div>
					<h3 class="text-2xl md:text-4xl font-black tracking-tight text-white leading-tight group-hover:text-[#818cf8] transition-colors duration-200">Discord Redesign<br/>&amp; New Features</h3>
					<p class="text-xs md:text-sm text-neutral-500 leading-relaxed mt-1 max-w-[52ch]">Cross-server activity feed, interest-based Stage discovery, and notification triage for power users in 10+ servers. Helped land my role at WPMU DEV.</p>
				</div>
				<div class="mt-6 md:mt-0 flex flex-col gap-3 relative z-10 md:shrink-0">
					<div class="flex flex-wrap gap-1.5">
						{#each ['Social Platform', 'Cross-server UX', 'Product Design'] as tag}
							<span class="px-2 py-0.5 rounded-full bg-white/5 text-label font-mono text-neutral-500 border border-white/5">{tag}</span>
						{/each}
					</div>
					<div class="flex items-center gap-4">
						<span class="flex items-center gap-1 text-label font-mono text-neutral-500 group-hover:text-white transition-colors">View case <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg></span>
						<a href="https://www.behance.net/gallery/109150543/Discord-Re-Design-(New-Features-Changes)" target="_blank" rel="noopener noreferrer" onclick={(e) => e.stopPropagation()} class="flex items-center gap-1 text-label font-mono text-[#5865f2]/60 hover:text-[#818cf8] transition-colors">Behance ↗</a>
					</div>
				</div>
			</div>

		</div>
	</div>
</section>

<Testimonials />

<!-- (04) CAPABILITIES SECTION (Dark Section) -->
<section
	id="capabilities"
	data-theme="dark"
	class="py-16 sm:py-24 lg:py-32 bg-neutral-950 text-white border-t border-white/5 z-10 relative"
>
	<div class="container mx-auto px-6 max-w-[1320px]">
		<!-- ======================================= -->
		<!-- HEADER ROW -->
		<!-- ======================================= -->
		<div class="mb-24">
			<Chip theme="dark" spin="always" class="caps-chip mb-6" innerClass="px-6 py-2">
				<span class="text-label font-mono tracking-widest text-neutral-400 uppercase">Capabilities</span>
			</Chip>
			<h2
				class="font-black tracking-tighter text-white mb-6 leading-[1.1] mt-6 overflow-hidden"
				style="font-size: clamp(2.5rem, 4vw + 1rem, 4.5rem);"
			>
				<span class="caps-heading-inner block">What I <span class="shimmer-dark">Do</span></span>
			</h2>
			<p class="caps-desc text-lg text-neutral-400 leading-relaxed max-w-2xl">
				Research, product design and design systems — from the first
				user flow to the developer handoff.
			</p>
		</div>

		<!-- ======================================= -->
		<!-- LIST ITEMS -->
		<!-- ======================================= -->
		<div class="border-t border-neutral-800">
			{#each capabilities as cap}
				<div
					class="cap-row grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-16 py-8 md:py-12 border-b border-neutral-800 group transition-colors duration-300"
				>
					<div class="md:col-span-3 flex items-start md:items-center">
						<span
							class="text-sm font-mono text-neutral-600 group-hover:text-primary transition-colors duration-300"
							>{cap.id}</span
						>
					</div>
					<div class="md:col-span-4 flex items-start md:items-center">
						<h3
							class="text-3xl font-medium tracking-tight text-neutral-300 group-hover:text-white transition-colors duration-300"
						>
							{cap.title}
						</h3>
					</div>
					<div class="md:col-span-5 flex items-start md:items-center">
						<p
							class="text-neutral-500 leading-relaxed group-hover:text-neutral-400 transition-colors duration-300"
						>
							{cap.desc}
						</p>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- (06) CLIENT WORK / PARTNER SECTION -->

<!-- (08) GET IN TOUCH (CONTACT FORM SECTION - Dark Section) -->
<section
	id="contact"
	data-theme="dark"
	class="w-full py-16 sm:py-24 lg:py-32 bg-portfolio-base text-white border-t border-white/5 z-10 relative"
>
	<div class="container mx-auto px-6 max-w-[1320px] flex flex-col gap-16 lg:gap-24">
		<!-- ======================================= -->
		<!-- TOP: Typography & Direct Links          -->
		<!-- ======================================= -->
		<div class="flex flex-col max-w-5xl">
			<div
				class="contact-chip mb-8 self-start relative inline-flex overflow-hidden rounded-full p-[1px]"
			>
				<div
					class="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(transparent_270deg,rgba(255,255,255,0.65)_360deg)]"
				></div>
				<div
					class="inline-flex h-full w-full items-center justify-center rounded-full bg-portfolio-base px-6 py-2.5 relative z-10"
				>
					<span
						class="text-xs md:text-sm font-mono tracking-widest text-neutral-300 uppercase"
						>START A CONVERSATION</span
					>
				</div>
			</div>
			<h2
				class="font-black tracking-tighter text-white mb-8 leading-[1.1]"
				style="font-size: clamp(2.5rem, 4vw + 1rem, 4.5rem);"
			>
				<span class="contact-line block overflow-hidden"><span class="contact-line-inner block">Hiring? Let’s</span></span>
				<span class="contact-line block overflow-hidden"><span class="contact-line-inner block"><span class="shimmer-dark">Talk.</span></span></span>
			</h2>
			<p
				class="contact-desc text-xl md:text-2xl text-neutral-300 leading-relaxed max-w-4xl"
			>
				Open to full-time Senior Product Designer roles — India or
				remote. Also available for select freelance projects.
			</p>

			<!-- Mathematical Horizontal Divider -->
			<div class="w-full h-px bg-neutral-800/50 my-10"></div>

			<!-- Direct Links (Horizontal Row) -->
			<div
				class="flex flex-col sm:flex-row gap-8"
			>
				<a
					href="mailto:phantomcluster17@gmail.com"
					class="group flex items-center text-neutral-300 hover:text-white transition-colors text-base font-medium"
				>
					<!-- @ts-ignore -->
					<ion-icon
						name="mail-outline"
						class="w-6 h-6 mr-4 text-neutral-600 group-hover:text-primary transition-colors"
						aria-hidden="true"
						style="font-size: 24px; color: inherit;"
					></ion-icon>
					phantomcluster17@gmail.com
				</a>
				<a
					href="https://www.linkedin.com/in/phantom-cluster/"
					target="_blank"
					rel="noopener noreferrer"
					class="group flex items-center text-neutral-300 hover:text-white transition-colors text-base font-medium"
				>
					<!-- @ts-ignore -->
					<ion-icon
						name="logo-linkedin"
						class="w-6 h-6 mr-4 text-neutral-600 group-hover:text-primary transition-colors"
						aria-hidden="true"
						style="font-size: 24px; color: inherit;"
					></ion-icon>
					LinkedIn Profile
				</a>
			</div>
		</div>

		<!-- ======================================= -->
		<!-- BOTTOM: Dual-Path Intake Cards          -->
		<!-- ======================================= -->
		<div class="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
			<!-- Card 1: Typeform (Hover Physics) -->
			<a
				href="https://form.typeform.com/to/qKlWDcaw"
				target="_blank"
				rel="noopener noreferrer"
				class="contact-card group/card relative block overflow-hidden rounded-3xl p-[1px] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)]"
			>
				<!-- Default subtle border -->
				<div
					class="absolute inset-0 bg-white/5 transition-opacity duration-500 group-hover/card:opacity-0"
				></div>

				<!-- Animated spinning border -->
				<div
					class="absolute inset-[-1000%] motion-safe:animate-[spin_3s_linear_infinite] bg-[conic-gradient(transparent_270deg,rgba(255,255,255,0.65)_360deg)] opacity-0 group-hover/card:opacity-100 transition-opacity duration-500"
				></div>

				<!-- Inner Card Surface -->
				<div
					class="relative z-10 h-full w-full bg-[#0a0a0a] rounded-[calc(1.5rem-1px)] p-8 md:p-10 flex flex-col"
				>
					<!-- Ambient Glow -->
					<div
						class="absolute -top-12 -right-12 w-48 h-48 bg-primary/15 rounded-full blur-3xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none"
					></div>

					<div
						class="relative z-10 w-12 h-12 rounded-full bg-neutral-800 flex items-center justify-center mb-6 text-white shrink-0"
					>
						<svg
							class="w-5 h-5"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
							><path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
							></path></svg
						>
					</div>
					<h3
						class="relative z-10 text-2xl font-bold text-white mb-3"
					>
						Freelance Project Brief
					</h3>
					<p
						class="relative z-10 text-neutral-400 text-sm leading-relaxed mb-8 grow"
					>
						Have a freelance project? Share the details and I’ll
						reply with scope and timeline.
					</p>
					<div
						class="relative z-10 flex items-center text-white text-sm font-bold tracking-widest uppercase mt-auto"
					>
						Start Brief
						<svg
							class="w-4 h-4 ml-2 group-hover/card:translate-x-2 transition-transform duration-300"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
							><path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M17 8l4 4m0 0l-4 4m4-4H3"
							></path></svg
						>
					</div>
				</div>
			</a>

			<!-- Card 2: Calendly (Hover Physics) -->
			<a
				href="https://calendly.com/phantomcluster/30min"
				target="_blank"
				rel="noopener noreferrer"
				class="contact-card group/card relative block overflow-hidden rounded-3xl p-[1px] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)]"
			>
				<!-- Default subtle border -->
				<div
					class="absolute inset-0 bg-white/5 transition-opacity duration-500 group-hover/card:opacity-0"
				></div>

				<!-- Animated spinning border -->
				<div
					class="absolute inset-[-1000%] motion-safe:animate-[spin_3s_linear_infinite] bg-[conic-gradient(transparent_270deg,rgba(255,255,255,0.65)_360deg)] opacity-0 group-hover/card:opacity-100 transition-opacity duration-500"
				></div>

				<!-- Inner Card Surface -->
				<div
					class="relative z-10 h-full w-full bg-[#0a0a0a] rounded-[calc(1.5rem-1px)] p-8 md:p-10 flex flex-col"
				>
					<!-- Ambient Glow -->
					<div
						class="absolute -top-12 -right-12 w-48 h-48 bg-primary/15 rounded-full blur-3xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none"
					></div>

					<div
						class="relative z-10 w-12 h-12 rounded-full bg-neutral-800 flex items-center justify-center mb-6 text-white shrink-0"
					>
						<svg
							class="w-5 h-5"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
							><path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M8 7V3m8 4V3m-9 8h10M5 21h14a.2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
							></path></svg
						>
					</div>
					<h3
						class="relative z-10 text-2xl font-bold text-white mb-3"
					>
						Book a 30-min Call
					</h3>
					<p
						class="relative z-10 text-neutral-400 text-sm leading-relaxed mb-8 grow"
					>
						Hiring for a product or design-systems role? Pick a
						time that works and let’s talk.
					</p>
					<div
						class="relative z-10 flex items-center text-white text-sm font-bold tracking-widest uppercase mt-auto"
					>
						Book Call
						<svg
							class="w-4 h-4 ml-2 group-hover/card:translate-x-2 transition-transform duration-300"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
							><path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M17 8l4 4m0 0l-4 4m4-4H3"
							></path></svg
						>
					</div>
				</div>
			</a>
		</div>
	</div>
</section>



<style>
	/* ── DRAFT: Combined section marquee + bob ──────────────────────────── */
	.comb-scroll-l {
		width: max-content;
		animation: comb-left 32s linear infinite;
	}
	.comb-scroll-r {
		width: max-content;
		animation: comb-right 28s linear infinite;
	}
	@keyframes comb-left {
		from { transform: translateX(0); }
		to   { transform: translateX(-50%); }
	}
	@keyframes comb-right {
		from { transform: translateX(-50%); }
		to   { transform: translateX(0); }
	}


	/* ── Shimmer wipe — mirrors CaseStudyBento stat-hero approach ── */
	@keyframes shimmer-sweep {
		0%   { background-position: 200% center; }
		100% { background-position: -200% center; }
	}

	/* Grey shimmer for dark backgrounds: dim grey → silver → dim grey */
	.shimmer-dark {
		background: linear-gradient(
			105deg,
			rgba(80,80,80,1)   0%,
			rgba(165,165,165,1) 28%,
			rgba(100,100,100,1) 50%,
			rgba(165,165,165,1) 72%,
			rgba(80,80,80,1)   100%
		);
		background-size: 220% auto;
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
		animation: shimmer-sweep 5s linear infinite;
	}

	/* Grey shimmer for light backgrounds: mid-grey → light-grey gleam → mid-grey */
	.shimmer-light {
		background: linear-gradient(
			105deg,
			rgba(130,130,130,1)  0%,
			rgba(175,175,175,1)  28%,
			rgba(140,140,140,1)  50%,
			rgba(175,175,175,1)  72%,
			rgba(130,130,130,1)  100%
		);
		background-size: 220% auto;
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
		animation: shimmer-sweep 5s linear infinite;
	}
</style>
