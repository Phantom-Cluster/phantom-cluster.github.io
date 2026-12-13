<script lang="ts">
	import { onMount } from 'svelte';
	import { createLightRays } from './lightRays';

	interface Props {
		raysOrigin?: 'top-left' | 'top-center' | 'top-right' | 'left' | 'right' | 'bottom-left' | 'bottom-center' | 'bottom-right';
		raysColor?: string;
		raysSpeed?: number;
		lightSpread?: number;
		rayLength?: number;
		rayDensity?: number;
		tilt?: number;
		raySharpness?: number;
		glow?: number;
		haze?: number;
		atmosphere?: number;
		intensity?: number;
		fadeDistance?: number;
		saturation?: number;
		lightMode?: boolean;
		opacity?: number;
		maxDevicePixelRatio?: number;
		class?: string;
	}

	let { class: className = '', ...options }: Props = $props();

	let container: HTMLDivElement;
	let canvas: HTMLCanvasElement;

	onMount(() => {
		// Decorative: no pointer reactions; slowed motion under prefers-reduced-motion (handled in core).
		const destroy = createLightRays(container, canvas, options);
		return () => destroy?.();
	});
</script>

<div bind:this={container} class="relative w-full h-full overflow-hidden {className}">
	<canvas bind:this={canvas} class="absolute inset-0 block w-full h-full" aria-hidden="true"></canvas>
</div>
