<script lang="ts">
	interface Props {
		src: string;
		alt: string;
		/** 'side' = beside the title on lg+ (hidden below); 'under' = under the title below lg. */
		placement: 'side' | 'under';
	}

	let { src, alt, placement }: Props = $props();
</script>

{#if placement === 'side'}
	<figure class="hidden lg:block shrink-0 w-[34%] mt-14 overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50 shadow-sm">
		<img {src} {alt} loading="eager" fetchpriority="high" decoding="async" class="w-full max-h-[56vh] object-cover object-top" />
	</figure>
{:else}
	<figure class="lg:hidden mt-8 overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50 shadow-sm">
		<img {src} {alt} loading="lazy" decoding="async" class="w-full max-h-[34vh] object-cover object-top" />
	</figure>
{/if}
