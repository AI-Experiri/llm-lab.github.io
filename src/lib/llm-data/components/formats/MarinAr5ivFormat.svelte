<!-- ABOUTME: Sample view for Marin Ar5iv Markdown datasets (no-problem and warning splits) -->
<!-- ABOUTME: Extracts conversion status, arXiv paper link, title, abstract, and markdown body -->

<!-- SOURCE: https://huggingface.co/datasets/marin-community/ar5iv-no-problem-markdown - Schema and id conventions -->
<!-- SOURCE: https://huggingface.co/datasets/marin-community/ar5iv-warning-markdown - Schema and id conventions -->

<script>
	import MarkdownContent from '../MarkdownContent.svelte';

	let { sample } = $props();

	const id = $derived(sample?.id || '');
	const source = $derived(sample?.source || '');
	const rawText = $derived(sample?.text || '');

	const conversionStatus = $derived.by(() => {
		if (id.startsWith('no-problem/')) {
			return {
				label: 'Clean Conversion (no-problem)',
				classes: 'border-emerald-700/50 bg-emerald-900/40 text-emerald-300'
			};
		}
		if (id.startsWith('warning/')) {
			return {
				label: 'Converted with Warnings',
				classes: 'border-amber-700/50 bg-amber-900/40 text-amber-300'
			};
		}
		return null;
	});

	// Extract arXiv ID from paths like "no-problem/0001/cond-mat0001338.html" or "no-problem/2301/2301.12345.html"
	const arxivId = $derived.by(() => {
		if (!id) return '';
		const filename =
			id
				.split('/')
				.pop()
				?.replace(/\.html$/i, '') || '';
		if (/^\d{4}\.\d{4,5}(v\d+)?$/.test(filename)) {
			return filename;
		}
		const legacyMatch = filename.match(/^([a-z-]+?)(\d{7})(v\d+)?$/i);
		if (legacyMatch) {
			return `${legacyMatch[1]}/${legacyMatch[2]}${legacyMatch[3] || ''}`;
		}
		return filename;
	});

	const arxivUrl = $derived(
		arxivId && (/^\d{4}\.\d{4,5}/.test(arxivId) || /^[a-z-]+\/\d{7}/i.test(arxivId))
			? `https://arxiv.org/abs/${arxivId}`
			: ''
	);

	// Extract leading "# Title" and optional "## Abstract" section from markdown
	const parsed = $derived.by(() => {
		if (!rawText) return { title: '', abstract: '', body: '' };

		let remaining = rawText.trim();
		let title = '';
		let abstract = '';

		const titleMatch = remaining.match(/^#\s+([^\n]+)\n+/);
		if (titleMatch && titleMatch[1].trim().toLowerCase() !== 'references') {
			title = titleMatch[1].trim();
			remaining = remaining.slice(titleMatch[0].length).trim();
		}

		const abstractMatch = remaining.match(/^##\s+Abstract\s*\n+([\s\S]*?)(?=\n##\s+|\n#\s+|$)/i);
		if (abstractMatch) {
			abstract = abstractMatch[1].trim();
			remaining = (
				remaining.slice(0, abstractMatch.index) +
				remaining.slice(abstractMatch.index + abstractMatch[0].length)
			).trim();
		}

		return { title, abstract, body: remaining || rawText };
	});
</script>

<div class="space-y-3">
	<!-- Metadata badges -->
	<div class="flex flex-wrap items-center gap-2">
		<span
			class="rounded-full border border-red-700/50 bg-red-900/40 px-2 py-0.5 text-[var(--text-tiny)] text-red-300"
		>
			Marin Ar5iv
		</span>
		<span
			class="rounded-full border border-fuchsia-700/50 bg-fuchsia-900/40 px-2 py-0.5 text-[var(--text-tiny)] text-fuchsia-300"
		>
			Markdown
		</span>
		{#if conversionStatus}
			<span
				class="rounded-full border px-2 py-0.5 text-[var(--text-tiny)] {conversionStatus.classes}"
			>
				{conversionStatus.label}
			</span>
		{/if}
		{#if source}
			<span
				class="rounded-full border border-blue-700/50 bg-blue-900/40 px-2 py-0.5 text-[var(--text-tiny)] text-blue-300"
			>
				Source: {source}
			</span>
		{/if}
		{#if arxivId}
			{#if arxivUrl}
				<a
					href={arxivUrl}
					target="_blank"
					rel="noopener noreferrer external"
					class="rounded-full border border-cyan-700/50 bg-cyan-900/40 px-2 py-0.5 font-mono text-[var(--text-tiny)] text-cyan-300 transition-colors hover:text-cyan-200"
				>
					arXiv:{arxivId}
				</a>
			{:else}
				<span
					class="rounded-full border border-gray-600/50 bg-gray-700/40 px-2 py-0.5 font-mono text-[var(--text-tiny)] text-gray-300"
				>
					{arxivId}
				</span>
			{/if}
		{/if}
	</div>

	<!-- Extracted Title -->
	{#if parsed.title}
		<div class="border-l-4 border-red-500 pl-3">
			<h3 class="font-semibold text-[var(--color-text)] text-[var(--text-body)]">{parsed.title}</h3>
			{#if id}
				<p class="font-mono text-[var(--color-muted)] text-[var(--text-tiny)]">{id}</p>
			{/if}
		</div>
	{:else if id}
		<p class="font-mono text-[var(--color-muted)] text-[var(--text-tiny)]">Document: {id}</p>
	{/if}

	<!-- Extracted Abstract -->
	{#if parsed.abstract}
		<div class="rounded-lg border-l-4 border-purple-500 bg-[var(--color-bg)] p-3">
			<p class="mb-1 text-[var(--text-tiny)] text-purple-400">Abstract</p>
			<MarkdownContent text={parsed.abstract} force={true} />
		</div>
	{/if}

	<!-- Paper Markdown Body -->
	<div class="rounded-lg border border-[var(--color-secondary)] bg-[var(--color-bg)] p-3">
		<p class="mb-2 text-[var(--color-muted)] text-[var(--text-tiny)]">Paper Markdown Content</p>
		<div class="max-h-96 overflow-y-auto">
			<MarkdownContent text={parsed.body} force={true} />
		</div>
	</div>
</div>
