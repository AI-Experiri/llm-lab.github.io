<!-- ABOUTME: Sample view for the FineWiki dataset -->
<!-- ABOUTME: Shows Wikipedia article metadata, parsed infoboxes, markdown content, and optional raw wikitext -->

<!-- SOURCE: https://huggingface.co/datasets/HuggingFaceFW/finewiki - Dataset card and schema -->

<script>
	import MarkdownContent from '../MarkdownContent.svelte';

	let { sample } = $props();

	const title = $derived(sample?.title || '');
	const text = $derived(sample?.text || '');
	const url = $derived(sample?.url || '');
	const language = $derived(sample?.in_language || '');
	const wikidataId = $derived(sample?.wikidata_id || '');
	const dateModified = $derived(sample?.date_modified ? sample.date_modified.split('T')[0] : '');
	const hasMath = $derived(Boolean(sample?.has_math));
	const bytesHtml = $derived(sample?.bytes_html);
	const wikitext = $derived(sample?.wikitext || '');

	const infoboxes = $derived.by(() => {
		const raw = sample?.infoboxes;
		if (!raw) return [];
		try {
			const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
			return Array.isArray(parsed) ? parsed : [];
		} catch {
			return [];
		}
	});

	function formatBytes(bytes) {
		if (typeof bytes !== 'number') return '';
		if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB HTML`;
		if (bytes >= 1024) return `${(bytes / 1024).toFixed(1)} KB HTML`;
		return `${bytes} B HTML`;
	}
</script>

<div class="space-y-3">
	<!-- Metadata badges -->
	<div class="flex flex-wrap items-center gap-2">
		<span
			class="rounded-full border border-blue-700/50 bg-blue-900/40 px-2 py-0.5 text-[var(--text-tiny)] text-blue-300"
		>
			FineWiki
		</span>
		<span
			class="rounded-full border border-fuchsia-700/50 bg-fuchsia-900/40 px-2 py-0.5 text-[var(--text-tiny)] text-fuchsia-300"
		>
			Markdown
		</span>
		{#if language}
			<span
				class="rounded-full border border-cyan-700/50 bg-cyan-900/40 px-2 py-0.5 text-[var(--text-tiny)] text-cyan-300 uppercase"
			>
				{language}
			</span>
		{/if}
		{#if hasMath}
			<span
				class="rounded-full border border-purple-700/50 bg-purple-900/40 px-2 py-0.5 text-[var(--text-tiny)] text-purple-300"
			>
				Contains Math
			</span>
		{/if}
		{#if wikidataId}
			<a
				href="https://www.wikidata.org/wiki/{wikidataId}"
				target="_blank"
				rel="noopener noreferrer external"
				class="rounded-full border border-emerald-700/50 bg-emerald-900/40 px-2 py-0.5 font-mono text-[var(--text-tiny)] text-emerald-300 transition-colors hover:text-emerald-200"
			>
				{wikidataId}
			</a>
		{/if}
		{#if dateModified}
			<span class="text-[var(--color-muted)] text-[var(--text-tiny)]">
				Modified: {dateModified}
			</span>
		{/if}
		{#if typeof bytesHtml === 'number'}
			<span class="text-[var(--color-muted)] text-[var(--text-tiny)]">
				{formatBytes(bytesHtml)}
			</span>
		{/if}
	</div>

	<!-- Title & Wikipedia link -->
	{#if title}
		<div class="border-l-4 border-blue-500 pl-3">
			<h3 class="font-semibold text-[var(--color-text)] text-[var(--text-body)]">{title}</h3>
			{#if url}
				<a
					href={url}
					target="_blank"
					rel="noopener noreferrer external"
					class="text-[var(--color-primary)] text-[var(--text-tiny)] transition-colors hover:text-pink-400"
				>
					View on Wikipedia
				</a>
			{/if}
		</div>
	{/if}

	<!-- Extracted Infoboxes -->
	{#if infoboxes.length > 0}
		<details class="group">
			<summary
				class="flex cursor-pointer items-center gap-2 text-[var(--color-primary)] text-[var(--text-small)] transition-colors hover:text-pink-400"
			>
				<span class="transition-transform group-open:rotate-90">+</span>
				Extracted Infoboxes ({infoboxes.length})
			</summary>
			<div class="mt-2 space-y-2">
				{#each infoboxes as box, idx (idx)}
					<div class="rounded-lg border border-[var(--color-secondary)] bg-[var(--color-bg)] p-3">
						{#if box?.title}
							<p class="mb-2 font-medium text-[var(--text-tiny)] text-blue-300">{box.title}</p>
						{/if}
						{#if box?.data && typeof box.data === 'object'}
							<div class="space-y-1 text-[var(--text-tiny)]">
								{#each Object.entries(box.data) as [key, val] (key)}
									<div class="grid grid-cols-3 gap-2">
										<span class="text-[var(--color-muted)]">{key}</span>
										<span class="col-span-2 break-words text-[var(--color-text)]">
											{typeof val === 'string' ? val : JSON.stringify(val)}
										</span>
									</div>
								{/each}
							</div>
						{/if}
					</div>
				{/each}
			</div>
		</details>
	{/if}

	<!-- Markdown Article Content -->
	<div class="rounded-lg border border-[var(--color-secondary)] bg-[var(--color-bg)] p-3">
		<p class="mb-2 text-[var(--color-muted)] text-[var(--text-tiny)]">Extracted Article Markdown</p>
		<div class="max-h-96 overflow-y-auto">
			<MarkdownContent {text} force={true} />
		</div>
	</div>

	<!-- Raw Wikitext -->
	{#if wikitext}
		<details class="group">
			<summary
				class="flex cursor-pointer items-center gap-2 text-[var(--color-primary)] text-[var(--text-small)] transition-colors hover:text-pink-400"
			>
				<span class="transition-transform group-open:rotate-90">+</span>
				Source Wikitext
			</summary>
			<div class="mt-2 rounded-lg border border-[var(--color-secondary)] bg-[var(--color-bg)] p-3">
				<pre
					class="max-h-64 overflow-auto font-mono break-words whitespace-pre-wrap text-[var(--color-muted)] text-[var(--text-tiny)]">{wikitext}</pre>
			</div>
		</details>
	{/if}
</div>
