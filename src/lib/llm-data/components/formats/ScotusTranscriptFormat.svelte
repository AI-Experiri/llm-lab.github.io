<!-- ABOUTME: Sample view for the Official US SCOTUS Oral Arguments dataset -->
<!-- ABOUTME: Displays case metadata, PDF extraction stats, official supremecourt.gov link, and transcript text -->

<!-- SOURCE: https://huggingface.co/datasets/incrediblecrab/us-scotus-oral-arguments - argument-transcripts schema -->

<script>
	let { sample } = $props();

	const title = $derived(sample?.title || '');
	const url = $derived(sample?.url || '');
	const partition = $derived(sample?.partition || '');
	const term = $derived(sample?.term);
	const date = $derived(sample?.date || '');
	const docket = $derived(sample?.docket || '');
	const textSource = $derived(sample?.text_source || '');
	const extractor = $derived(sample?.extractor || '');
	const pages = $derived(sample?.pages);
	const imagePages = $derived(sample?.image_pages);
	const ocrPages = $derived(sample?.ocr_pages);
	const fileSize = $derived(sample?.file_size);

	// HuggingFace first-rows truncates very large strings as JSON-escaped snippets starting with a quote
	function normalizeTranscriptText(raw) {
		if (!raw || typeof raw !== 'string') return '';
		if (raw.startsWith('"') && raw.includes('\\n')) {
			const stripped = raw.endsWith('"') ? raw.slice(1, -1) : raw.slice(1);
			return stripped
				.replace(/\\n/g, '\n')
				.replace(/\\r/g, '')
				.replace(/\\t/g, '\t')
				.replace(/\\"/g, '"');
		}
		return raw;
	}

	const transcriptText = $derived(normalizeTranscriptText(sample?.text || sample?.ocr_text || ''));
	const isOcr = $derived(!sample?.text && Boolean(sample?.ocr_text));

	function formatBytes(bytes) {
		if (typeof bytes !== 'number') return '';
		if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB PDF`;
		if (bytes >= 1024) return `${(bytes / 1024).toFixed(1)} KB PDF`;
		return `${bytes} B`;
	}
</script>

<div class="space-y-3">
	<!-- Metadata badges -->
	<div class="flex flex-wrap items-center gap-2 text-[var(--text-tiny)]">
		<span class="rounded-full border border-blue-700/50 bg-blue-900/40 px-2 py-0.5 text-blue-300">
			SCOTUS Official
		</span>
		<span
			class="rounded-full border border-emerald-700/50 bg-emerald-900/40 px-2 py-0.5 text-emerald-300"
		>
			U.S. Gov Public Domain
		</span>
		{#if partition || term}
			<span
				class="rounded-full border border-purple-700/50 bg-purple-900/40 px-2 py-0.5 text-purple-300"
			>
				{partition || `OT${term}`}
			</span>
		{/if}
		{#if docket}
			<span
				class="rounded-full border border-cyan-700/50 bg-cyan-900/40 px-2 py-0.5 font-mono text-cyan-300"
			>
				Docket {docket}
			</span>
		{/if}
		{#if textSource}
			<span
				class="rounded-full border border-amber-700/50 bg-amber-900/40 px-2 py-0.5 text-amber-300 capitalize"
			>
				Source: {textSource}
			</span>
		{/if}
		{#if date}
			<span class="text-[var(--color-muted)]">{date}</span>
		{/if}
	</div>

	<!-- Case Title & Official PDF Link -->
	{#if title || url}
		<div class="border-l-4 border-blue-500 pl-3">
			{#if title}
				<h3 class="font-semibold text-[var(--color-text)] text-[var(--text-body)]">{title}</h3>
			{/if}
			{#if url}
				<a
					href={url}
					target="_blank"
					rel="noopener noreferrer external"
					class="text-[var(--color-primary)] text-[var(--text-tiny)] transition-colors hover:text-pink-400"
				>
					View official PDF on supremecourt.gov
				</a>
			{/if}
		</div>
	{/if}

	<!-- PDF & Extraction Stats -->
	<div
		class="grid gap-2 rounded-lg border border-[var(--color-secondary)] bg-[var(--color-bg)] p-3 text-[var(--text-tiny)] sm:grid-cols-3"
	>
		{#if typeof pages === 'number'}
			<div>
				<span class="text-[var(--color-muted)]">Pages: </span>
				<span class="font-mono text-[var(--color-text)]">
					{pages}{#if typeof ocrPages === 'number' && ocrPages > 0}
						({ocrPages} OCR){/if}
				</span>
			</div>
		{/if}
		{#if typeof fileSize === 'number'}
			<div>
				<span class="text-[var(--color-muted)]">Original File: </span>
				<span class="font-mono text-[var(--color-text)]">{formatBytes(fileSize)}</span>
			</div>
		{/if}
		{#if extractor}
			<div class="truncate">
				<span class="text-[var(--color-muted)]">Extractor: </span>
				<span class="font-mono text-[var(--color-text)]">{extractor}</span>
			</div>
		{/if}
		{#if typeof imagePages === 'number' && imagePages > 0}
			<div>
				<span class="text-[var(--color-muted)]">Scanned Image Pages: </span>
				<span class="font-mono text-[var(--color-text)]">{imagePages}</span>
			</div>
		{/if}
	</div>

	<!-- Transcript Text -->
	<div class="rounded-lg border border-[var(--color-secondary)] bg-[var(--color-bg)] p-3">
		<p class="mb-2 text-[var(--color-muted)] text-[var(--text-tiny)]">
			{isOcr ? 'OCR Transcript Text' : 'Extracted Transcript Text'}
		</p>
		{#if transcriptText}
			<div class="max-h-96 overflow-y-auto">
				<p
					class="leading-relaxed break-words whitespace-pre-wrap text-[var(--color-text)] text-[var(--text-small)]"
				>
					{transcriptText}
				</p>
			</div>
		{:else}
			<p class="text-[var(--color-muted)] text-[var(--text-small)]">
				No extracted text available for this PDF row.
			</p>
		{/if}
	</div>
</div>
