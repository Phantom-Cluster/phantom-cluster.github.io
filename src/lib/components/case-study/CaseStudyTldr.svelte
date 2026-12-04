<script lang="ts">
	interface Result {
		value: string;
		label: string;
	}

	interface Props {
		problem: string;
		role: string;
		team: string;
		timeline: string;
		actions: string[];
		decision: string;
		results: Result[];
		attribution?: string;
	}

	let { problem, role, team, timeline, actions, decision, results, attribution }: Props = $props();
</script>

<section aria-labelledby="tldr-heading" class="bg-[#0a0a0c] px-6 py-16 md:py-20 border-t border-white/5">
	<div class="max-w-7xl mx-auto rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-10">
		<p class="text-label font-mono tracking-[0.3em] text-neutral-500 uppercase mb-3">TL;DR · 20-second read</p>
		<h2 id="tldr-heading" class="text-2xl md:text-3xl font-black tracking-tight text-white leading-snug max-w-[48ch]">
			{problem}
		</h2>

		<dl class="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8 pb-8 border-b border-white/10">
			<div>
				<dt class="text-label font-mono tracking-widest text-neutral-500 uppercase">My role</dt>
				<dd class="text-sm text-white mt-1">{role}</dd>
			</div>
			<div>
				<dt class="text-label font-mono tracking-widest text-neutral-500 uppercase">Team</dt>
				<dd class="text-sm text-white mt-1">{team}</dd>
			</div>
			<div>
				<dt class="text-label font-mono tracking-widest text-neutral-500 uppercase">Timeline</dt>
				<dd class="text-sm text-white mt-1">{timeline}</dd>
			</div>
		</dl>

		<div class="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-8">
			<div>
				<h3 class="text-label font-mono tracking-widest text-neutral-500 uppercase mb-3">What I did</h3>
				<ul class="space-y-2">
					{#each actions as action}
						<li class="text-sm text-neutral-300 leading-relaxed pl-4 border-l border-white/15">{action}</li>
					{/each}
				</ul>
				<h3 class="text-label font-mono tracking-widest text-neutral-500 uppercase mt-8 mb-3">Key decision</h3>
				<p class="text-sm text-neutral-300 leading-relaxed">{decision}</p>
			</div>
			<div>
				<h3 class="text-label font-mono tracking-widest text-neutral-500 uppercase mb-3">Results</h3>
				<ul class="grid grid-cols-2 gap-4">
					{#each results as result}
						<li class="rounded-2xl bg-white/[0.03] border border-white/5 p-4">
							<span class="block text-3xl font-black text-white tracking-tight">{result.value}</span>
							<span class="block text-xs text-neutral-400 mt-1">{result.label}</span>
						</li>
					{/each}
				</ul>
				{#if attribution}
					<p class="text-xs text-neutral-500 leading-relaxed mt-4">{attribution}</p>
				{/if}
			</div>
		</div>
	</div>
</section>
