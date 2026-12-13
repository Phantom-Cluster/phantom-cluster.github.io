<script lang="ts">
	import { ROLES, CURRENT_FOCUS } from '$lib/data/profile';

	const role = ROLES.find((r) => r.id === 'independent')!;
	const areas = ['Orders', 'Kitchen display', 'Inventory', 'Staff and leave'];
</script>

<!-- "Now" card: current independent product. Do not name the product or show pricing. -->
<!-- TODO(owner): add product images/screens here when ready (a <figure> slot next to the text). -->
<article
	class="relative w-full rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden border border-white/10 bg-neutral-950 text-white p-7 sm:p-10 lg:p-12 shadow-2xl shadow-black/40"
	aria-labelledby="now-heading"
>
	<div class="flex flex-wrap items-center gap-3 mb-6">
		<span class="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 text-xs font-medium text-white">
			<span class="relative flex h-2 w-2" aria-hidden="true">
				<span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 motion-reduce:animate-none"></span>
				<span class="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span>
			</span>
			Now
		</span>
		<span class="text-label font-mono tracking-[0.2em] text-neutral-400 uppercase">{role.start} – Present</span>
	</div>

	<h3 id="now-heading" class="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tighter leading-[1.08] max-w-[24ch]">
		{role.title}
	</h3>

	<p class="mt-5 text-base md:text-lg text-neutral-300 leading-relaxed max-w-[62ch]">
		{CURRENT_FOCUS}
	</p>

	<ul class="mt-7 flex flex-wrap gap-2" aria-label="Product areas">
		{#each areas as area}
			<li class="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-label font-mono tracking-wider text-neutral-300 uppercase">{area}</li>
		{/each}
	</ul>
</article>
