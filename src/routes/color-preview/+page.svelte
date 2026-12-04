<svelte:head>
	<meta name="robots" content="noindex, nofollow" />
</svelte:head>

<section class="min-h-screen bg-[#050505] p-6 md:p-12 font-sans text-white">
  <div class="max-w-5xl mx-auto space-y-12">

    <header class="border-b border-[#222] pb-6">
      <h1 class="text-3xl font-bold tracking-tight">Production Token Staging</h1>
      <p class="text-sm font-mono text-[#888] uppercase tracking-widest mt-2">Apple Greyscale &times; B2B Blue &times; Semantic Data</p>
    </header>

    <!-- QUOTE BLOCK OPTIONS ──────────────────────────────────────────── -->
    <div class="space-y-5">
      <div class="border-b border-[#222] pb-4">
        <h2 class="text-lg font-bold tracking-tight">Quote Block — 3 Options</h2>
        <p class="text-[10px] font-mono text-[#555] uppercase tracking-widest mt-1">Replacing the broken " treatment · all rendered on bg-black production context</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">

        <!-- A: Editorial Left Rule ──── clean, no glyph -->
        <div class="bg-black rounded-2xl border border-[#2a2a2a] overflow-hidden">
          <div class="px-4 py-2.5 border-b border-[#1a1a1a]">
            <span class="text-[9px] font-mono text-[#2244FF] uppercase tracking-widest">A · Editorial Rule</span>
          </div>
          <blockquote class="px-5 py-6 border-l-[3px] border-[#2244FF] mx-4 my-5 bg-white/3 rounded-r-xl flex flex-col gap-4">
            <p class="text-sm text-neutral-300 italic leading-relaxed">
              I spend more time figuring out where to click than actually using the plugin. Everything looks different.
            </p>
            <span class="text-[9px] font-mono text-neutral-500">User research · WPMU DEV user survey · pre-SUI 3</span>
          </blockquote>
        </div>

        <!-- B: Watermark Glyph ──── giant " as texture, pill attribution -->
        <div class="bg-black rounded-2xl border border-[#2a2a2a] overflow-hidden">
          <div class="px-4 py-2.5 border-b border-[#1a1a1a]">
            <span class="text-[9px] font-mono text-[#2244FF] uppercase tracking-widest">B · Watermark Glyph</span>
          </div>
          <blockquote class="m-4 bg-white/3 rounded-xl px-5 py-6 relative overflow-hidden flex flex-col justify-between gap-4 min-h-[140px]">
            <span class="absolute -top-5 -left-1 text-[9rem] font-black leading-none select-none pointer-events-none"
              style="color: rgba(255,255,255,0.045);">"</span>
            <p class="text-sm text-neutral-300 italic leading-relaxed relative z-10">
              I spend more time figuring out where to click than actually using the plugin. Everything looks different.
            </p>
            <span class="self-start px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[9px] font-mono text-neutral-500 relative z-10">
              User research · pre-SUI 3
            </span>
          </blockquote>
        </div>

        <!-- C: Research Artifact ──── labeled signal card with avatar -->
        <div class="bg-black rounded-2xl border border-[#2a2a2a] overflow-hidden">
          <div class="px-4 py-2.5 border-b border-[#1a1a1a]">
            <span class="text-[9px] font-mono text-[#2244FF] uppercase tracking-widest">C · Research Artifact</span>
          </div>
          <blockquote class="m-4 bg-white/3 rounded-xl px-5 py-5 border border-white/6 flex flex-col gap-3">
            <div class="flex items-center gap-2">
              <span class="w-1.5 h-1.5 rounded-full bg-[#EF4444] shrink-0" style="animation: pulse 2s infinite;"></span>
              <span class="text-[9px] font-mono text-[#EF4444] uppercase tracking-widest">User signal · pre-redesign</span>
            </div>
            <p class="text-sm text-neutral-300 italic leading-relaxed">
              "I spend more time figuring out where to click than actually using the plugin. Everything looks different."
            </p>
            <div class="flex items-center gap-2.5 pt-2.5 border-t border-white/5">
              <div class="w-6 h-6 rounded-full bg-[#2244FF]/15 border border-[#2244FF]/25 flex items-center justify-center shrink-0">
                <span class="text-[8px] font-bold text-[#2244FF]">U</span>
              </div>
              <span class="text-[9px] font-mono text-neutral-500">WPMU DEV user survey · pre-SUI 3</span>
            </div>
          </blockquote>
        </div>

      </div>
    </div>

    <!-- STAGED PORTFOLIO COMPONENTS -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">

      <!-- ADOPTION CARD (Spans 2 columns) -->
      <div class="md:col-span-2 bg-[#0A0A0A] rounded-4xl border border-[#222] p-10 flex flex-col justify-between shadow-2xl">
        <div>
          <span class="text-[10px] font-mono tracking-widest text-[#666] uppercase mb-6 block">Adoption</span>
          <div class="flex items-center gap-4 mb-2">
            <!-- Legacy Data (Semantic Red Strike) -->
            <span class="text-6xl font-bold text-[#333] tracking-tighter line-through decoration-[#EF4444] decoration-[4px]">1M</span>
            <!-- Action Accent (B2B Blue) -->
            <span class="text-4xl text-[#1C0EB6] font-light">&rarr;</span>
            <!-- Success Data (Semantic Green) -->
            <span class="text-6xl font-bold text-white tracking-tighter">2M<span class="text-[#10B981]">+</span></span>
          </div>
          <p class="text-sm text-[#888]">Smush installs since the redesigned onboarding shipped.</p>
        </div>

        <!-- Sub-metrics -->
        <div class="flex gap-12 border-t border-[#222] pt-6 mt-10">
          <div>
            <span class="text-[10px] font-mono tracking-widest text-[#666] uppercase block mb-1">Bounce Rate</span>
            <span class="text-2xl font-bold text-[#10B981]">-37%</span>
          </div>
          <div>
            <span class="text-[10px] font-mono tracking-widest text-[#666] uppercase block mb-1">Pro Conversions</span>
            <span class="text-2xl font-bold text-[#10B981]">+47%</span>
          </div>
        </div>
      </div>

      <!-- PERFORMANCE & ACTION CARD -->
      <div class="flex flex-col gap-6">
        <!-- Metric Block -->
        <div class="bg-[#0A0A0A] rounded-4xl border border-[#222] p-10 flex-1 flex flex-col justify-center shadow-2xl">
          <span class="text-[10px] font-mono tracking-widest text-[#666] uppercase mb-4 block">Performance</span>
          <span class="text-7xl font-bold text-[#10B981] tracking-tighter block mb-2">80%</span>
          <p class="text-sm text-[#888]">Page rendering boost via Hummingbird.</p>
        </div>

        <!-- Interactive Action Block -->
        <div class="bg-[#111] rounded-2xl border border-[#222] p-5 flex justify-between items-center group cursor-pointer hover:border-[#1C0EB6] transition-colors duration-300 shadow-xl">
          <span class="text-sm font-medium text-[#ccc] group-hover:text-white transition-colors">Explore SUI 3 System</span>
          <span class="text-[#1C0EB6] group-hover:translate-x-1 transition-transform">&rarr;</span>
        </div>
      </div>

    </div>
  </div>
</section>
