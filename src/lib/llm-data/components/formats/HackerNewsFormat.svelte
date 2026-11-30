<!-- ABOUTME: Sample view for the Hacker News dataset -->
<!-- ABOUTME: Displays item type, author, score, discussion metadata, link, and decoded post or comment text -->

<!-- SOURCE: https://huggingface.co/datasets/open-index/hacker-news - Data fields table defines type integers (1=story, 2=comment, 3=poll, 4=pollopt, 5=job) -->

<script>
	let { sample } = $props();

	const typeLabels = {
		1: { label: 'Story', classes: 'border-orange-700/50 bg-orange-900/40 text-orange-300' },
		2: { label: 'Comment', classes: 'border-blue-700/50 bg-blue-900/40 text-blue-300' },
		3: { label: 'Poll', classes: 'border-purple-700/50 bg-purple-900/40 text-purple-300' },
		4: { label: 'Poll Option', classes: 'border-indigo-700/50 bg-indigo-900/40 text-indigo-300' },
		5: { label: 'Job', classes: 'border-emerald-700/50 bg-emerald-900/40 text-emerald-300' }
	};

	const id = $derived(sample?.id);
	const typeInfo = $derived(
		typeLabels[sample?.type] || {
			label: `Type ${sample?.type ?? 'unknown'}`,
			classes: 'border-gray-600/50 bg-gray-700/40 text-gray-300'
		}
	);
	const author = $derived(sample?.by || '');
	const time = $derived(sample?.time ? String(sample.time).replace('T', ' ') : '');
	const title = $derived(sample?.title || '');
	const url = $derived(sample?.url || '');
	const score = $derived(sample?.score);
	const descendants = $derived(sample?.descendants);
	const parent = $derived(sample?.parent);
	const kidsCount = $derived(Array.isArray(sample?.kids) ? sample.kids.length : 0);
	const isDead = $derived(Boolean(sample?.dead));
	const isDeleted = $derived(Boolean(sample?.deleted));

	// HN stores comment and Ask HN bodies as HTML fragments; convert common tags and entities to plain text
	function formatHnText(raw) {
		if (!raw) return '';
		return raw
			.replace(/<p>/gi, '\n\n')
			.replace(/<br\s*\/?>/gi, '\n')
			.replace(/<[^>]+>/g, '')
			.replace(/&#x27;/g, "'")
			.replace(/&#34;|&quot;/g, '"')
			.replace(/&amp;/g, '&')
			.replace(/&lt;/g, '<')
			.replace(/&gt;/g, '>')
			.replace(/&#x2F;/g, '/')
			.trim();
	}

	const cleanText = $derived(formatHnText(sample?.text || ''));
</script>

<div class="space-y-3">
	<!-- Metadata badges -->
	<div class="flex flex-wrap items-center gap-2">
		<span
			class="rounded-full border border-orange-700/50 bg-orange-900/40 px-2 py-0.5 text-[var(--text-tiny)] text-orange-300"
		>
			Hacker News
		</span>
		<span class="rounded-full border px-2 py-0.5 text-[var(--text-tiny)] {typeInfo.classes}">
			{typeInfo.label}
		</span>
		{#if typeof score === 'number' && score > 0}
			<span
				class="rounded-full border border-amber-700/50 bg-amber-900/40 px-2 py-0.5 text-[var(--text-tiny)] text-amber-300"
			>
				{score}
				{score === 1 ? 'point' : 'points'}
			</span>
		{/if}
		{#if typeof descendants === 'number' && descendants > 0}
			<span
				class="rounded-full border border-cyan-700/50 bg-cyan-900/40 px-2 py-0.5 text-[var(--text-tiny)] text-cyan-300"
			>
				{descendants}
				{descendants === 1 ? 'comment' : 'comments'}
			</span>
		{:else if kidsCount > 0}
			<span
				class="rounded-full border border-cyan-700/50 bg-cyan-900/40 px-2 py-0.5 text-[var(--text-tiny)] text-cyan-300"
			>
				{kidsCount}
				{kidsCount === 1 ? 'reply' : 'replies'}
			</span>
		{/if}
		{#if isDead}
			<span
				class="rounded-full border border-red-700/50 bg-red-900/40 px-2 py-0.5 text-[var(--text-tiny)] text-red-300"
			>
				Dead
			</span>
		{/if}
		{#if isDeleted}
			<span
				class="rounded-full border border-red-700/50 bg-red-900/40 px-2 py-0.5 text-[var(--text-tiny)] text-red-300"
			>
				Deleted
			</span>
		{/if}
	</div>

	<!-- Author, timestamp, and HN item links -->
	<div class="flex flex-wrap items-center gap-3 text-[var(--color-muted)] text-[var(--text-tiny)]">
		{#if author}
			<span>by <span class="font-medium text-[var(--color-text)]">{author}</span></span>
		{/if}
		{#if time}
			<span>{time} UTC</span>
		{/if}
		{#if id}
			<a
				href="https://news.ycombinator.com/item?id={id}"
				target="_blank"
				rel="noopener noreferrer external"
				class="text-[var(--color-primary)] transition-colors hover:text-pink-400"
			>
				HN #{id}
			</a>
		{/if}
		{#if parent && parent > 0}
			<a
				href="https://news.ycombinator.com/item?id={parent}"
				target="_blank"
				rel="noopener noreferrer external"
				class="text-blue-400 transition-colors hover:text-blue-300"
			>
				Parent #{parent}
			</a>
		{/if}
	</div>

	<!-- Story / Job / Poll Title & External URL -->
	{#if title || url}
		<div class="rounded-lg border-l-4 border-orange-500 bg-[var(--color-bg)] p-3">
			{#if title}
				<h3 class="font-semibold text-[var(--color-text)] text-[var(--text-body)]">{title}</h3>
			{/if}
			{#if url}
				<a
					href={url}
					target="_blank"
					rel="noopener noreferrer external"
					class="mt-1 block truncate text-[var(--color-primary)] text-[var(--text-tiny)] transition-colors hover:text-pink-400"
				>
					{url}
				</a>
			{/if}
		</div>
	{/if}

	<!-- Comment or Self-post Text -->
	{#if cleanText}
		<div class="rounded-lg border border-[var(--color-secondary)] bg-[var(--color-bg)] p-3">
			<p class="mb-2 text-[var(--color-muted)] text-[var(--text-tiny)]">
				{sample?.type === 2 ? 'Comment Text' : 'Post Text'}
			</p>
			<div class="max-h-96 overflow-y-auto">
				<p
					class="leading-relaxed break-words whitespace-pre-wrap text-[var(--color-text)] text-[var(--text-small)]"
				>
					{cleanText}
				</p>
			</div>
		</div>
	{:else if !title}
		<p class="text-[var(--color-muted)] text-[var(--text-small)]">
			This item has no text content (deleted or empty entry).
		</p>
	{/if}
</div>
