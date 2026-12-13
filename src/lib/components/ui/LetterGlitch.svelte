<script lang="ts">
	import { onMount } from 'svelte';
	import { createLetterGlitch } from './letterGlitch';

	interface Props {
		glitchColors?: string[];
		baseColor?: string;
		fontSize?: number;
		spacing?: number;
		density?: number;
		baseOpacity?: number;
		glitchAmount?: number;
		speed?: number;
		flow?: number;
		edgeFade?: number;
		centerFade?: number;
		lightMode?: boolean;
		dpr?: number;
		class?: string;
	}

	let { class: className = '', ...options }: Props = $props();

	let container: HTMLDivElement;
	let canvas: HTMLCanvasElement;

	onMount(() => {
		// Decorative background: never interactive, static frame under prefers-reduced-motion
		// (the core checks the media query itself).
		const destroy = createLetterGlitch(container, canvas, { ...options, interactive: false });
		return () => destroy?.();
	});
</script>

<div bind:this={container} class="relative w-full h-full overflow-hidden {className}">
	<canvas bind:this={canvas} class="absolute inset-0 block w-full h-full" aria-hidden="true"></canvas>
</div>
