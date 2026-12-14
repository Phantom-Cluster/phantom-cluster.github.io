<script lang="ts">
	import PatternWaves from '$lib/components/ui/PatternWaves.svelte';
</script>

<!-- Decorative case-study hero background (dark): gray Pattern Waves, blurred, masked off the text column.
     aria-hidden, no pointer events, pauses off-screen, slows/stops under prefers-reduced-motion. -->
<div class="cs-hero-pattern absolute inset-0 -z-10 pointer-events-none" aria-hidden="true">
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
		color="#8a8f98"
		opacity={0.5}
		backgroundColor="#0E0D0C"
		fade="edges"
		fadeSize={0.5}
	/>
</div>
<!-- Scrims keep text contrast: wash on phones, left-to-right fade on desktop, bottom fade into the next section. -->
<div class="absolute inset-0 -z-10 pointer-events-none" aria-hidden="true">
	<div class="absolute inset-0 bg-portfolio-base/55 md:bg-transparent md:bg-gradient-to-r md:from-portfolio-base md:via-portfolio-base/70 md:to-transparent"></div>
	<div class="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-portfolio-base"></div>
</div>

<style>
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
