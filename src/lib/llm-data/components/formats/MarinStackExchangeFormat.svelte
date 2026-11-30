<!-- ABOUTME: Sample view for the Marin Stack Exchange Markdown dataset -->
<!-- ABOUTME: Parses markdown threads into structured question, answers with vote counts, site metadata, and tags -->

<!-- SOURCE: https://huggingface.co/datasets/marin-community/stackexchange-markdown - Schema and markdown thread structure -->

<script>
	import MarkdownContent from '../MarkdownContent.svelte';

	let { sample } = $props();

	const title = $derived(sample?.title || '');
	const url = $derived(sample?.url || '');
	const dateCreated = $derived(
		sample?.date_created ? String(sample.date_created).split('T')[0] : ''
	);
	const rawText = $derived(sample?.text || '');

	const siteHost = $derived.by(() => {
		if (!url) return '';
		try {
			return new URL(url).hostname;
		} catch {
			return '';
		}
	});

	const parsed = $derived.by(() => {
		if (!rawText) return { question: '', answers: [], tags: [] };

		let body = rawText;
		let tags = [];

		// Extract trailing Tags block (e.g. ---\nTags: cost, estimation\n---)
		const tagsMatch = body.match(/\n?---\s*\nTags:\s*([^\n]+)\n---\s*$/);
		if (tagsMatch) {
			tags = tagsMatch[1]
				.split(',')
				.map((t) => t.trim())
				.filter(Boolean);
			body = body.slice(0, tagsMatch.index).trim();
		}

		// Split on top-level "# Question" and "# Answer" headings
		const parts = body.split(/^# (Question|Answer)\s*$/m);
		let question = '';
		const answers = [];

		for (let i = 1; i < parts.length; i += 2) {
			const kind = parts[i];
			let content = (parts[i + 1] || '').trim();

			if (kind === 'Question') {
				content = content.replace(/^Title:\s*[^\n]*\n?/, '').trim();
				question = content;
			} else if (kind === 'Answer') {
				let votes = null;
				const voteMatch = content.match(/^>\s*(-?\d+)\s+votes?\s*$/m);
				if (voteMatch) {
					votes = Number(voteMatch[1]);
					content = content.replace(/^>\s*-?\d+\s+votes?\s*$/m, '').trim();
				}
				answers.push({ content, votes });
			}
		}

		return { question, answers, tags };
	});
</script>

<div class="space-y-3">
	<!-- Metadata badges -->
	<div class="flex flex-wrap items-center gap-2">
		<span
			class="rounded-full border border-orange-700/50 bg-orange-900/40 px-2 py-0.5 text-[var(--text-tiny)] text-orange-300"
		>
			Marin Stack Exchange
		</span>
		<span
			class="rounded-full border border-fuchsia-700/50 bg-fuchsia-900/40 px-2 py-0.5 text-[var(--text-tiny)] text-fuchsia-300"
		>
			Markdown
		</span>
		{#if siteHost}
			<span
				class="rounded-full border border-blue-700/50 bg-blue-900/40 px-2 py-0.5 text-[var(--text-tiny)] text-blue-300"
			>
				{siteHost}
			</span>
		{/if}
		{#if parsed.answers.length > 0}
			<span
				class="rounded-full border border-emerald-700/50 bg-emerald-900/40 px-2 py-0.5 text-[var(--text-tiny)] text-emerald-300"
			>
				{parsed.answers.length}
				{parsed.answers.length === 1 ? 'answer' : 'answers'}
			</span>
		{/if}
		{#if dateCreated}
			<span class="text-[var(--color-muted)] text-[var(--text-tiny)]">{dateCreated}</span>
		{/if}
	</div>

	<!-- Title & original link -->
	{#if title || url}
		<div class="border-l-4 border-orange-500 pl-3">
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
					View on Stack Exchange
				</a>
			{/if}
		</div>
	{/if}

	<!-- Tags -->
	{#if parsed.tags.length > 0}
		<div class="flex flex-wrap items-center gap-1.5">
			{#each parsed.tags as tag (tag)}
				<span
					class="rounded border border-purple-700/40 bg-purple-900/30 px-2 py-0.5 font-mono text-[var(--text-tiny)] text-purple-300"
				>
					{tag}
				</span>
			{/each}
		</div>
	{/if}

	<!-- Structured Question & Answers or fallback -->
	{#if parsed.question || parsed.answers.length > 0}
		{#if parsed.question}
			<div class="rounded-lg border-l-4 border-amber-500 bg-[var(--color-bg)] p-3">
				<p class="mb-2 text-[var(--text-tiny)] text-amber-400">Question</p>
				<div class="max-h-64 overflow-y-auto">
					<MarkdownContent text={parsed.question} force={true} />
				</div>
			</div>
		{/if}

		{#if parsed.answers.length > 0}
			<div class="max-h-[30rem] space-y-2 overflow-y-auto">
				{#each parsed.answers as answer, idx (idx)}
					<div class="rounded-lg border-l-4 border-emerald-500 bg-[var(--color-bg)] p-3">
						<div class="mb-2 flex items-center justify-between gap-2">
							<p class="text-[var(--text-tiny)] text-emerald-400">Answer #{idx + 1}</p>
							{#if answer.votes !== null}
								<span
									class="rounded-full border border-emerald-700/50 bg-emerald-900/40 px-2 py-0.5 text-[var(--text-tiny)] text-emerald-300"
								>
									{answer.votes}
									{answer.votes === 1 ? 'vote' : 'votes'}
								</span>
							{/if}
						</div>
						<MarkdownContent text={answer.content} force={true} />
					</div>
				{/each}
			</div>
		{/if}
	{:else}
		<div class="rounded-lg border border-[var(--color-secondary)] bg-[var(--color-bg)] p-3">
			<p class="mb-2 text-[var(--color-muted)] text-[var(--text-tiny)]">Thread Content</p>
			<div class="max-h-96 overflow-y-auto">
				<MarkdownContent text={rawText} force={true} />
			</div>
		</div>
	{/if}
</div>
