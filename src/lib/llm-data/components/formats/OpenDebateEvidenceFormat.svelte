<!-- ABOUTME: Sample view for the OpenDebateEvidence-Deduplicated-Anonymized dataset -->
<!-- ABOUTME: Shows debate card metadata, argument claim tag, citation, summary, spoken text, and full evidence -->

<!-- SOURCE: https://huggingface.co/datasets/Hellisotherpeople/OpenDebateEvidence-Deduplicated-Anonymized - Dataset card and schema -->

<script>
	let { sample } = $props();

	const tag = $derived(sample?.tag || '');
	const cite = $derived(sample?.cite || '');
	const fullcite = $derived(sample?.fullcite || '');
	const summary = $derived(sample?.summary || '');
	const spoken = $derived(sample?.spoken || '');
	const fulltext = $derived(sample?.fulltext || '');
	const textLength = $derived(sample?.textLength);
	const pocket = $derived(sample?.pocket || '');
	const hat = $derived(sample?.hat || '');
	const block = $derived(sample?.block || '');
	const duplicateCount = $derived(sample?.duplicateCount);
	const side = $derived(sample?.side || '');
	const caselist = $derived(sample?.caselistDisplayName || '');
	const year = $derived(sample?.year);
	const event = $derived(sample?.event || '');
	const level = $derived(sample?.level || '');

	const sideLabel = $derived(side === 'A' ? 'Affirmative' : side === 'N' ? 'Negative' : side);
</script>

<div class="space-y-3">
	<!-- Metadata badges -->
	<div class="flex flex-wrap items-center gap-2 text-[var(--text-tiny)]">
		<span
			class="rounded-full border border-purple-700/50 bg-purple-900/40 px-2 py-0.5 text-purple-300"
		>
			OpenDebateEvidence-Dedup
		</span>
		{#if year}
			<span class="rounded-full border border-blue-700/50 bg-blue-900/40 px-2 py-0.5 text-blue-300">
				{year}
			</span>
		{/if}
		{#if level}
			<span
				class="rounded-full border border-teal-700/50 bg-teal-900/40 px-2 py-0.5 text-teal-300 uppercase"
			>
				{level}
			</span>
		{/if}
		{#if event}
			<span
				class="rounded-full border border-pink-700/50 bg-pink-900/40 px-2 py-0.5 text-pink-300 uppercase"
			>
				{event}
			</span>
		{/if}
		{#if sideLabel}
			<span
				class="rounded-full border border-emerald-700/50 bg-emerald-900/40 px-2 py-0.5 text-emerald-300"
			>
				{sideLabel}
			</span>
		{/if}
		{#if caselist}
			<span class="rounded-full border border-gray-600/50 bg-gray-700/40 px-2 py-0.5 text-gray-300">
				{caselist}
			</span>
		{/if}
		{#if typeof duplicateCount === 'number' && duplicateCount > 1}
			<span
				class="rounded-full border border-amber-700/50 bg-amber-900/40 px-2 py-0.5 text-amber-300"
			>
				{duplicateCount.toLocaleString()} duplicates collapsed
			</span>
		{/if}
	</div>

	<!-- Debate structure hierarchy -->
	{#if pocket || hat || block}
		<div
			class="flex flex-wrap items-center gap-2 text-[var(--color-muted)] text-[var(--text-tiny)]"
		>
			{#if pocket}
				<span>Pocket: <span class="text-[var(--color-text)]">{pocket}</span></span>
			{/if}
			{#if hat}
				<span>· Hat: <span class="text-[var(--color-text)]">{hat}</span></span>
			{/if}
			{#if block}
				<span>· Block: <span class="text-[var(--color-text)]">{block}</span></span>
			{/if}
		</div>
	{/if}

	<!-- Tag (Argument Claim) -->
	{#if tag}
		<div class="rounded-lg border-l-4 border-yellow-500 bg-[var(--color-bg)] p-3">
			<p class="mb-1 text-[var(--text-tiny)] text-yellow-400">Tag (Argument Claim)</p>
			<p class="font-medium text-[var(--color-text)] text-[var(--text-body)]">{tag}</p>
		</div>
	{/if}

	<!-- Citation -->
	{#if cite || fullcite}
		<div class="rounded-lg border border-[var(--color-secondary)] bg-[var(--color-bg)] p-3">
			<p class="mb-1 text-[var(--text-tiny)] text-cyan-400">Citation</p>
			{#if cite}
				<p class="font-medium text-[var(--color-text)] text-[var(--text-small)]">{cite}</p>
			{/if}
			{#if fullcite && fullcite !== cite}
				<p class="mt-1 break-words text-[var(--color-muted)] text-[var(--text-tiny)]">
					{fullcite}
				</p>
			{/if}
		</div>
	{/if}

	<!-- Summary (underlined text) & Spoken (highlighted text) -->
	{#if summary}
		<div class="rounded-lg border-l-4 border-blue-500 bg-[var(--color-bg)] p-3">
			<p class="mb-1 text-[var(--text-tiny)] text-blue-400">Summary (Underlined Evidence)</p>
			<div class="max-h-56 overflow-y-auto">
				<p class="leading-relaxed break-words text-[var(--color-text)] text-[var(--text-small)]">
					{summary}
				</p>
			</div>
		</div>
	{/if}

	{#if spoken}
		<div class="rounded-lg border-l-4 border-emerald-500 bg-[var(--color-bg)] p-3">
			<p class="mb-1 text-[var(--text-tiny)] text-emerald-400">Spoken (Highlighted in Round)</p>
			<div class="max-h-48 overflow-y-auto">
				<p class="leading-relaxed break-words text-[var(--color-text)] text-[var(--text-small)]">
					{spoken}
				</p>
			</div>
		</div>
	{/if}

	<!-- Full Evidence Text -->
	{#if fulltext}
		<details class="group">
			<summary
				class="flex cursor-pointer items-center gap-2 text-[var(--color-primary)] text-[var(--text-small)] transition-colors hover:text-pink-400"
			>
				<span class="transition-transform group-open:rotate-90">+</span>
				Full Evidence Text
				{#if typeof textLength === 'number'}
					<span class="text-[var(--color-muted)] text-[var(--text-tiny)]">
						({textLength.toLocaleString()} chars)
					</span>
				{/if}
			</summary>
			<div class="mt-2 rounded-lg border border-[var(--color-secondary)] bg-[var(--color-bg)] p-3">
				<div class="max-h-80 overflow-y-auto">
					<p
						class="leading-relaxed break-words whitespace-pre-wrap text-[var(--color-text)] text-[var(--text-small)]"
					>
						{fulltext}
					</p>
				</div>
			</div>
		</details>
	{/if}
</div>
