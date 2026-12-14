<script lang="ts">
	import { onMount } from 'svelte';
	import { createPatternWaves, buildPatternWavesSettings, type PatternWavesOptions } from './patternWaves';

	interface Props extends PatternWavesOptions {
		class?: string;
	}

	let { class: className = '', ...options }: Props = $props();

	let container: HTMLDivElement;
	const settingsRef: { current: ReturnType<typeof buildPatternWavesSettings> | null } = { current: null };
	const wakeRef: { current: (() => void) | null } = { current: null };

	$effect(() => {
		settingsRef.current = buildPatternWavesSettings(options);
		wakeRef.current?.();
	});

	onMount(() => {
		settingsRef.current ??= buildPatternWavesSettings(options);
		const destroy = createPatternWaves(container, settingsRef, wakeRef);
		return () => destroy?.();
	});
</script>

<div bind:this={container} class="relative w-full h-full overflow-hidden {className}"></div>
