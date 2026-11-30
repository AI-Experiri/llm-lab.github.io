<!-- ABOUTME: Sample view for the Common Pile Caselaw Access Project dataset -->
<!-- ABOUTME: Displays court case metadata, author, public domain license, case caption, and opinion text -->

<!-- SOURCE: https://huggingface.co/datasets/common-pile/caselaw_access_project - Dataset card and schema -->

<script>
	let { sample } = $props();

	const id = $derived(sample?.id || '');
	const source = $derived(sample?.source || '');
	const metadata = $derived(sample?.metadata || {});
	const rawText = $derived(sample?.text || '');

	const reporter = $derived(id.includes('/') ? id.split('/')[0] : '');

	const parsed = $derived.by(() => {
		if (!rawText) return { caption: '', body: '' };
		const cleanedLines = rawText.split('\n').map((l) => l.trim());
		const firstNonEmptyIdx = cleanedLines.findIndex((l) => l.length > 0);
		if (firstNonEmptyIdx === -1) return { caption: '', body: '' };
		const caption = cleanedLines[firstNonEmptyIdx];
		const body = cleanedLines
			.slice(firstNonEmptyIdx + 1)
			.join('\n')
			.replace(/\n{3,}/g, '\n\n')
			.trim();
		return { caption, body };
	});
</script>

<div class="space-y-3">
	<!-- Metadata badges -->
	<div class="flex flex-wrap items-center gap-2 text-[var(--text-tiny)]">
		<span class="rounded-full border border-blue-700/50 bg-blue-900/40 px-2 py-0.5 text-blue-300">
			{source || 'Caselaw Access Project'}
		</span>
		{#if metadata?.license}
			<span
				class="rounded-full border border-emerald-700/50 bg-emerald-900/40 px-2 py-0.5 text-emerald-300"
			>
				{metadata.license}
			</span>
		{/if}
		{#if reporter}
			<span
				class="rounded-full border border-purple-700/50 bg-purple-900/40 px-2 py-0.5 font-mono text-purple-300"
			>
				{reporter}
			</span>
		{/if}
		{#if metadata?.author}
			<span
				class="rounded-full border border-amber-700/50 bg-amber-900/40 px-2 py-0.5 text-amber-300"
			>
				Author: {metadata.author}
			</span>
		{/if}
	</div>

	<!-- Case Caption & Source Link -->
	{#if parsed.caption || id}
		<div class="border-l-4 border-blue-500 pl-3">
			{#if parsed.caption}
				<h3 class="font-semibold text-[var(--color-text)] text-[var(--text-body)]">
					{parsed.caption}
				</h3>
			{/if}
			<div class="mt-0.5 flex flex-wrap items-center gap-3 text-[var(--text-tiny)]">
				{#if id}
					<span class="font-mono text-[var(--color-muted)]">{id}</span>
				{/if}
				{#if metadata?.url}
					<a
						href={metadata.url}
						target="_blank"
						rel="noopener noreferrer external"
						class="text-[var(--color-primary)] transition-colors hover:text-pink-400"
					>
						{metadata.url}
					</a>
				{/if}
			</div>
		</div>
	{/if}

	<!-- Opinion Text -->
	<div class="rounded-lg border border-[var(--color-secondary)] bg-[var(--color-bg)] p-3">
		<p class="mb-2 text-[var(--color-muted)] text-[var(--text-tiny)]">Court Opinion</p>
		<div class="max-h-[30rem] overflow-y-auto">
			<p
				class="leading-relaxed break-words whitespace-pre-wrap text-[var(--color-text)] text-[var(--text-small)]"
			>
				{parsed.body || rawText}
			</p>
		</div>
	</div>
</div>
