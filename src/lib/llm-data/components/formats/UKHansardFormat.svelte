<!-- ABOUTME: Sample view for the Common Pile UK Hansard dataset -->
<!-- ABOUTME: Displays parliamentary chamber metadata, Open Parliament Licence info, and speaker-formatted proceedings -->

<!-- SOURCE: https://huggingface.co/datasets/common-pile/uk_hansard_filtered - Dataset card and schema -->

<script>
	let { sample } = $props();

	const id = $derived(sample?.id || '');
	const source = $derived(sample?.source || '');
	const metadata = $derived(sample?.metadata || {});
	const text = $derived(sample?.text || '');

	const chamberLabel = $derived(
		source
			? source
					.replace(/^uk-hansard-/, '')
					.split('-')
					.map((w) => w.charAt(0).toUpperCase() + w.slice(1))
					.join(' ')
			: ''
	);

	const sessionDate = $derived.by(() => {
		const match = id.match(/(\d{4}-\d{2}-\d{2})/);
		return match ? match[1] : '';
	});

	const licenseParts = $derived.by(() => {
		const raw = metadata?.license || '';
		const urlMatch = raw.match(/(https?:\/\/\S+)/);
		const url = urlMatch ? urlMatch[1] : '';
		const label = raw.replace(/\s*-\s*https?:\/\/\S+/, '').trim() || raw;
		return { label, url };
	});

	// Parse lines into speaker contributions ("Speaker Name: ...") and section headings
	const entries = $derived.by(() => {
		if (!text) return [];
		const lines = text
			.split('\n')
			.map((l) => l.trim())
			.filter(Boolean);
		const result = [];
		for (const line of lines.slice(0, 80)) {
			const speakerMatch = line.match(/^([A-Z][^:]{1,65}):\s+(.+)$/);
			if (speakerMatch) {
				result.push({ kind: 'speech', speaker: speakerMatch[1], body: speakerMatch[2] });
			} else {
				result.push({ kind: 'heading', body: line });
			}
		}
		return result;
	});

	const totalLines = $derived(
		text
			? text
					.split('\n')
					.map((l) => l.trim())
					.filter(Boolean).length
			: 0
	);
</script>

<div class="space-y-3">
	<!-- Metadata badges -->
	<div class="flex flex-wrap items-center gap-2 text-[var(--text-tiny)]">
		<span
			class="rounded-full border border-emerald-700/50 bg-emerald-900/40 px-2 py-0.5 text-emerald-300"
		>
			UK Hansard
		</span>
		{#if chamberLabel}
			<span class="rounded-full border border-blue-700/50 bg-blue-900/40 px-2 py-0.5 text-blue-300">
				{chamberLabel}
			</span>
		{/if}
		{#if metadata?.year}
			<span
				class="rounded-full border border-purple-700/50 bg-purple-900/40 px-2 py-0.5 text-purple-300"
			>
				{metadata.year}
			</span>
		{/if}
		{#if metadata?.language}
			<span
				class="rounded-full border border-cyan-700/50 bg-cyan-900/40 px-2 py-0.5 text-cyan-300 uppercase"
			>
				{metadata.language}
			</span>
		{/if}
		{#if licenseParts.label}
			{#if licenseParts.url}
				<a
					href={licenseParts.url}
					target="_blank"
					rel="noopener noreferrer external"
					class="rounded-full border border-amber-700/50 bg-amber-900/40 px-2 py-0.5 text-amber-300 transition-colors hover:text-amber-200"
				>
					{licenseParts.label}
				</a>
			{:else}
				<span
					class="rounded-full border border-amber-700/50 bg-amber-900/40 px-2 py-0.5 text-amber-300"
				>
					{licenseParts.label}
				</span>
			{/if}
		{/if}
	</div>

	<!-- Session ID & Date -->
	{#if id || sessionDate}
		<div
			class="flex flex-wrap items-center gap-3 text-[var(--color-muted)] text-[var(--text-tiny)]"
		>
			{#if id}
				<span>Session ID: <span class="font-mono text-[var(--color-text)]">{id}</span></span>
			{/if}
			{#if sessionDate}
				<span>Date: <span class="text-[var(--color-text)]">{sessionDate}</span></span>
			{/if}
		</div>
	{/if}

	<!-- Parliamentary Proceedings -->
	<div class="rounded-lg border border-[var(--color-secondary)] bg-[var(--color-bg)] p-3">
		<div class="mb-2 flex items-center justify-between gap-2">
			<p class="text-[var(--color-muted)] text-[var(--text-tiny)]">Parliamentary Record</p>
			{#if totalLines > entries.length}
				<span class="text-[var(--color-muted)] text-[var(--text-tiny)]">
					Showing first {entries.length} of {totalLines} entries
				</span>
			{/if}
		</div>
		<div class="max-h-[30rem] space-y-2 overflow-y-auto">
			{#each entries as entry, idx (idx)}
				{#if entry.kind === 'speech'}
					<div class="rounded border-l-2 border-emerald-500/70 bg-[var(--color-surface)]/50 p-2.5">
						<p class="mb-1 font-semibold text-[var(--text-tiny)] text-emerald-300">
							{entry.speaker}
						</p>
						<p
							class="leading-relaxed break-words text-[var(--color-text)] text-[var(--text-small)]"
						>
							{entry.body}
						</p>
					</div>
				{:else}
					<p class="pt-1 font-semibold text-[var(--color-primary)] text-[var(--text-small)]">
						{entry.body}
					</p>
				{/if}
			{/each}
		</div>
	</div>
</div>
