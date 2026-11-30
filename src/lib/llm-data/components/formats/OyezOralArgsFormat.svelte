<!-- ABOUTME: Sample view for the Oyez SCOTUS Oral Arguments dataset -->
<!-- ABOUTME: Displays case metadata and courtroom dialogue turns color-coded by Justice and Advocate roles -->

<!-- SOURCE: https://huggingface.co/datasets/ai-law-society-lab/oral-args-data-and-results - Cleaned Oyez transcript JSON schema (CC-BY-4.0) -->

<script>
	let { sample } = $props();

	const title = $derived(sample?.title || '');
	const filePath = $derived(sample?.file_path || '');
	const sourceUrl = $derived(sample?.source_url || '');

	// Parse term year and docket from filename like "1991.112_orig-transcript.json"
	const fileInfo = $derived.by(() => {
		const filename = filePath.split('/').pop() || '';
		const match = filename.match(/^(\d{4})\.(.+?)-transcript\.json$/);
		if (!match) return { term: '', docket: '' };
		return { term: match[1], docket: match[2] };
	});

	const allTurns = $derived.by(() => {
		const sections = Array.isArray(sample?.sections) ? sample.sections : [];
		const turns = [];
		for (let sIdx = 0; sIdx < sections.length; sIdx++) {
			const sectionTurns = Array.isArray(sections[sIdx]?.turns) ? sections[sIdx].turns : [];
			for (const turn of sectionTurns) {
				turns.push({ ...turn, sectionIndex: sIdx });
			}
		}
		return turns;
	});

	const visibleLimit = 40;
	let showAll = $state(false);
	const displayedTurns = $derived(showAll ? allTurns : allTurns.slice(0, visibleLimit));

	function formatTime(seconds) {
		if (typeof seconds !== 'number' || Number.isNaN(seconds)) return '';
		const mins = Math.floor(seconds / 60);
		const secs = Math.floor(seconds % 60);
		return `${mins}:${String(secs).padStart(2, '0')}`;
	}

	function isJustice(speaker) {
		const role = (speaker?.role || '').toLowerCase();
		return role.includes('justice') || role.includes('judge');
	}
</script>

<div class="space-y-3">
	<!-- Metadata badges -->
	<div class="flex flex-wrap items-center gap-2 text-[var(--text-tiny)]">
		<span
			class="rounded-full border border-indigo-700/50 bg-indigo-900/40 px-2 py-0.5 text-indigo-300"
		>
			Oyez Oral Arguments
		</span>
		<span
			class="rounded-full border border-emerald-700/50 bg-emerald-900/40 px-2 py-0.5 text-emerald-300"
		>
			CC-BY-4.0
		</span>
		{#if fileInfo.term}
			<span class="rounded-full border border-blue-700/50 bg-blue-900/40 px-2 py-0.5 text-blue-300">
				Term {fileInfo.term}
			</span>
		{/if}
		{#if fileInfo.docket}
			<span
				class="rounded-full border border-cyan-700/50 bg-cyan-900/40 px-2 py-0.5 font-mono text-cyan-300"
			>
				Docket {fileInfo.docket}
			</span>
		{/if}
		{#if allTurns.length > 0}
			<span
				class="rounded-full border border-purple-700/50 bg-purple-900/40 px-2 py-0.5 text-purple-300"
			>
				{allTurns.length} turns
			</span>
		{/if}
	</div>

	<!-- Case Title & Source JSON Link -->
	{#if title || sourceUrl}
		<div class="border-l-4 border-indigo-500 pl-3">
			{#if title}
				<h3 class="font-semibold text-[var(--color-text)] text-[var(--text-body)]">{title}</h3>
			{/if}
			{#if sourceUrl}
				<a
					href={sourceUrl}
					target="_blank"
					rel="noopener noreferrer external"
					class="text-[var(--color-primary)] text-[var(--text-tiny)] transition-colors hover:text-pink-400"
				>
					View transcript JSON on HuggingFace
				</a>
			{/if}
		</div>
	{/if}

	<!-- Courtroom Dialogue Turns -->
	{#if displayedTurns.length > 0}
		<div class="max-h-[32rem] space-y-2 overflow-y-auto">
			{#each displayedTurns as turn, idx (idx)}
				{@const justice = isJustice(turn.speaker)}
				<div
					class="rounded-lg bg-[var(--color-bg)] p-3 {justice
						? 'border-l-4 border-purple-500'
						: 'border-l-4 border-cyan-500'}"
				>
					<div class="mb-1.5 flex flex-wrap items-center justify-between gap-2">
						<div class="flex flex-wrap items-center gap-1.5">
							<span
								class="font-medium text-[var(--text-tiny)] {justice
									? 'text-purple-300'
									: 'text-cyan-300'}"
							>
								{turn.speaker?.name || 'Unknown Speaker'}
							</span>
							{#if turn.speaker?.role}
								<span
									class="rounded border px-1.5 py-0.5 text-[var(--text-tiny)] capitalize {justice
										? 'border-purple-700/40 bg-purple-900/30 text-purple-300'
										: 'border-cyan-700/40 bg-cyan-900/30 text-cyan-300'}"
								>
									{turn.speaker.role}
								</span>
							{/if}
							{#if turn.speaker?.side}
								<span
									class="rounded border border-amber-700/40 bg-amber-900/30 px-1.5 py-0.5 text-[var(--text-tiny)] text-amber-300 capitalize"
								>
									{turn.speaker.side}
								</span>
							{/if}
						</div>
						{#if typeof turn.start === 'number' && typeof turn.stop === 'number'}
							<span class="font-mono text-[var(--color-muted)] text-[var(--text-tiny)]">
								{formatTime(turn.start)} – {formatTime(turn.stop)}
							</span>
						{/if}
					</div>
					<p
						class="leading-relaxed break-words whitespace-pre-wrap text-[var(--color-text)] text-[var(--text-small)]"
					>
						{turn.text || ''}
					</p>
				</div>
			{/each}
		</div>

		{#if allTurns.length > visibleLimit}
			<button
				type="button"
				onclick={() => (showAll = !showAll)}
				class="text-[var(--color-primary)] text-[var(--text-tiny)] transition-colors hover:text-pink-400"
			>
				{showAll
					? `Show first ${visibleLimit} turns`
					: `Show all ${allTurns.length} turns (${allTurns.length - visibleLimit} more)`}
			</button>
		{/if}
	{:else}
		<p class="text-[var(--color-muted)] text-[var(--text-small)]">
			No transcript turns found in this file.
		</p>
	{/if}
</div>
