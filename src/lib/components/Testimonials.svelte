<script lang="ts">
	import { testimonials } from '$lib/data/testimonials';
</script>

{#if testimonials.length > 0}
	<section aria-labelledby="testimonials-heading" class="bg-background px-6 py-20 md:py-28">
		<div class="max-w-[1320px] mx-auto">
			<p class="text-label font-mono uppercase tracking-widest text-muted-foreground mb-4">What teammates say</p>
			<h2 id="testimonials-heading" class="text-display font-black tracking-tight text-foreground max-w-[18ch]">
				Worked with me?
			</h2>
			<ul class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-12">
				{#each testimonials as t (t.name)}
					<li class="rounded-card bg-card border border-border p-6 sm:p-8 flex flex-col">
						<blockquote class="text-lead text-foreground leading-relaxed flex-1">“{t.quote}”</blockquote>
						<p class="mt-6 text-caption text-muted-foreground">
							{#if t.profileUrl}
								<a href={t.profileUrl} target="_blank" rel="noopener noreferrer" class="font-semibold text-foreground hover:underline">{t.name}</a>
							{:else}
								<span class="font-semibold text-foreground">{t.name}</span>
							{/if}
							· {t.role}, {t.company}
						</p>
					</li>
				{/each}
			</ul>
		</div>
	</section>
{/if}
