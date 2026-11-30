<!-- ABOUTME: Sample view for the Atlantic-CC Sample dataset -->
<!-- ABOUTME: Shows licence, crawl, filter-stage quality scores, and deduplication stats above the page text -->

<!-- SOURCE: https://huggingface.co/datasets/marin-community/Atlantic-CC-Sample - "Fields" table defines every label shown here -->

<script>
	import MarkdownContent from '../MarkdownContent.svelte';
	import { looksLikeMarkdown } from '$lib/llm-data/data/markdown.js';

	let { sample } = $props();

	// fuzzy_cluster_size value the dataset card reserves for the giant chained cluster
	const giantChainedCluster = 4557202931;

	const text = $derived(sample?.text || '');
	const isMarkdown = $derived(looksLikeMarkdown(text));
	const url = $derived(sample?.url || '');
	const crawl = $derived(sample?.crawl || '');
	const license = $derived(sample?.license || '');

	const qualityScores = $derived([
		{ stage: 'Stage 1', name: 'fasttext_score', value: sample?.fasttext_score },
		{ stage: 'Stage 2', name: 'pooled_prob', value: sample?.pooled_prob },
		{ stage: 'Stage 3', name: 'modernbert_prob', value: sample?.modernbert_prob }
	]);

	const exactCopies = $derived(sample?.exact_copies);
	const fuzzyClusterSize = $derived(sample?.fuzzy_cluster_size);

	function formatScore(value) {
		return typeof value === 'number' ? value.toFixed(3) : 'not reached';
	}
</script>

<div class="space-y-3">
	<!-- Metadata badges -->
	<div class="flex flex-wrap items-center gap-2">
		<span
			class="rounded-full border border-cyan-700/50 bg-cyan-900/40 px-2 py-0.5 text-[var(--text-tiny)] text-cyan-300"
		>
			Atlantic-CC
		</span>
		{#if license}
			<span
				class="rounded-full border border-emerald-700/50 bg-emerald-900/40 px-2 py-0.5 text-[var(--text-tiny)] text-emerald-300"
			>
				License: {license}
			</span>
		{/if}
		{#if crawl}
			<span
				class="rounded-full border border-blue-700/50 bg-blue-900/40 px-2 py-0.5 text-[var(--text-tiny)] text-blue-300"
			>
				Crawl: {crawl}
			</span>
		{/if}
		{#if isMarkdown}
			<span
				class="rounded-full border border-fuchsia-700/50 bg-fuchsia-900/40 px-2 py-0.5 text-[var(--text-tiny)] text-fuchsia-300"
			>
				Markdown
			</span>
		{/if}
	</div>

	<!-- URL -->
	{#if url}
		<div class="flex items-center gap-2">
			<span class="text-[var(--color-muted)] text-[var(--text-tiny)]">Source:</span>
			<a
				href={url}
				target="_blank"
				rel="noopener noreferrer external"
				class="max-w-md truncate text-[var(--color-primary)] text-[var(--text-tiny)] transition-colors hover:text-pink-400"
			>
				{url}
			</a>
		</div>
	{/if}

	<div class="grid gap-3 sm:grid-cols-2">
		<!-- Quality filter scores -->
		<div class="rounded-lg border border-[var(--color-secondary)] bg-[var(--color-bg)] p-3">
			<p class="mb-2 text-[var(--color-muted)] text-[var(--text-tiny)]">Quality Filter Scores</p>
			<div class="space-y-1.5 text-[var(--text-tiny)]">
				{#each qualityScores as score (score.name)}
					<div class="flex justify-between gap-2">
						<span class="text-[var(--color-muted)]">
							{score.stage} · <span class="font-mono">{score.name}</span>
						</span>
						<span class="font-mono text-[var(--color-text)]">{formatScore(score.value)}</span>
					</div>
				{/each}
			</div>
		</div>

		<!-- Deduplication stats -->
		<div class="rounded-lg border border-[var(--color-secondary)] bg-[var(--color-bg)] p-3">
			<p class="mb-2 text-[var(--color-muted)] text-[var(--text-tiny)]">Before Deduplication</p>
			<div class="space-y-1.5 text-[var(--text-tiny)]">
				<div class="flex justify-between gap-2">
					<span class="text-[var(--color-muted)]">Exact copies (1 = unique)</span>
					<span class="font-mono text-[var(--color-text)]">{exactCopies}</span>
				</div>
				<div class="flex justify-between gap-2">
					<span class="text-[var(--color-muted)]">Near-duplicate cluster size</span>
					<span class="font-mono text-[var(--color-text)]">
						{fuzzyClusterSize === giantChainedCluster ? 'giant chained cluster' : fuzzyClusterSize}
					</span>
				</div>
			</div>
		</div>
	</div>

	<!-- Text content -->
	<div class="rounded-lg border border-[var(--color-secondary)] bg-[var(--color-bg)] p-3">
		<p class="mb-2 text-[var(--color-muted)] text-[var(--text-tiny)]">Extracted Main Text</p>
		<div class="max-h-96 overflow-y-auto">
			<MarkdownContent {text} />
		</div>
	</div>
</div>
