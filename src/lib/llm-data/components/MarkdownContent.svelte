<!-- ABOUTME: Reusable Markdown renderer for dataset sample text -->
<!-- ABOUTME: Detects markdown syntax automatically and renders structured Svelte elements without raw HTML injection -->

<script>
	import { looksLikeMarkdown, parseMarkdownBlocks } from '$lib/llm-data/data/markdown.js';

	let { text = '', force = false, showBadge = false } = $props();

	const isMarkdown = $derived(force || looksLikeMarkdown(text));
	const blocks = $derived(isMarkdown ? parseMarkdownBlocks(text) : []);
</script>

{#snippet renderInline(tokens)}
	{#each tokens as token, idx (idx)}
		{#if token.type === 'code'}
			<code
				class="rounded bg-[var(--color-secondary)] px-1 py-0.5 font-mono text-[var(--color-accent)] text-[var(--text-tiny)]"
				>{token.value}</code
			>
		{:else if token.type === 'bold'}
			<strong class="font-semibold text-[var(--color-text)]">{token.value}</strong>
		{:else if token.type === 'italic'}
			<em class="italic">{token.value}</em>
		{:else if token.type === 'strike'}
			<del class="text-[var(--color-muted)] line-through">{token.value}</del>
		{:else if token.type === 'link'}
			<a
				href={token.href}
				target="_blank"
				rel="noopener noreferrer external"
				class="text-[var(--color-primary)] underline transition-colors hover:text-pink-400"
				>{token.text}</a
			>
		{:else}
			{token.value}
		{/if}
	{/each}
{/snippet}

{#if isMarkdown && blocks.length > 0}
	<div class="space-y-2.5 text-[var(--color-text)] text-[var(--text-small)]">
		{#if showBadge}
			<div>
				<span
					class="rounded-full border border-fuchsia-700/50 bg-fuchsia-900/40 px-2 py-0.5 text-[var(--text-tiny)] text-fuchsia-300"
				>
					Markdown
				</span>
			</div>
		{/if}

		{#each blocks as block, bIdx (bIdx)}
			{#if block.type === 'heading'}
				{#if block.level === 1}
					<h3
						class="border-b border-[var(--color-secondary)] pb-1 font-bold text-[var(--color-text)] text-[var(--text-h3)]"
					>
						{@render renderInline(block.tokens)}
					</h3>
				{:else if block.level === 2}
					<h4 class="pt-1 font-semibold text-[var(--color-primary)] text-[var(--text-body)]">
						{@render renderInline(block.tokens)}
					</h4>
				{:else}
					<h5 class="pt-0.5 font-semibold text-[var(--color-accent)] text-[var(--text-small)]">
						{@render renderInline(block.tokens)}
					</h5>
				{/if}
			{:else if block.type === 'code'}
				<div
					class="overflow-hidden rounded-lg border border-[var(--color-secondary)] bg-[var(--color-surface)]"
				>
					{#if block.lang}
						<div
							class="border-b border-[var(--color-secondary)] px-3 py-1 font-mono text-[var(--color-muted)] text-[var(--text-tiny)]"
						>
							{block.lang}
						</div>
					{/if}
					<pre
						class="overflow-x-auto p-3 font-mono text-[var(--color-text)] text-[var(--text-tiny)]"><code
							>{block.code}</code
						></pre>
				</div>
			{:else if block.type === 'table'}
				<div class="overflow-x-auto rounded-lg border border-[var(--color-secondary)]">
					<table class="w-full border-collapse text-left text-[var(--text-tiny)]">
						<thead class="bg-[var(--color-secondary)]/60">
							<tr>
								{#each block.headers as headerCell, hIdx (hIdx)}
									<th
										class="border-b border-[var(--color-secondary)] px-2.5 py-1.5 font-semibold text-[var(--color-text)]"
									>
										{@render renderInline(headerCell)}
									</th>
								{/each}
							</tr>
						</thead>
						<tbody>
							{#each block.rows as row, rIdx (rIdx)}
								<tr class="border-b border-[var(--color-secondary)]/50 last:border-b-0">
									{#each row as cell, cIdx (cIdx)}
										<td class="px-2.5 py-1.5 align-top text-[var(--color-text)]">
											{@render renderInline(cell)}
										</td>
									{/each}
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			{:else if block.type === 'blockquote'}
				<blockquote
					class="space-y-1 border-l-2 border-[var(--color-accent)] pl-3 text-[var(--color-muted)] italic"
				>
					{#each block.lines as qLine, qIdx (qIdx)}
						<p class="leading-relaxed break-words">{@render renderInline(qLine)}</p>
					{/each}
				</blockquote>
			{:else if block.type === 'list'}
				{#if block.ordered}
					<ol class="list-decimal space-y-1 pl-5">
						{#each block.items as item, iIdx (iIdx)}
							<li class="leading-relaxed break-words">{@render renderInline(item)}</li>
						{/each}
					</ol>
				{:else}
					<ul class="list-disc space-y-1 pl-5">
						{#each block.items as item, iIdx (iIdx)}
							<li class="leading-relaxed break-words">{@render renderInline(item)}</li>
						{/each}
					</ul>
				{/if}
			{:else if block.type === 'hr'}
				<hr class="border-[var(--color-secondary)]" />
			{:else if block.type === 'paragraph'}
				<p class="leading-relaxed break-words whitespace-pre-wrap">
					{@render renderInline(block.tokens)}
				</p>
			{/if}
		{/each}
	</div>
{:else}
	<p
		class="leading-relaxed break-words whitespace-pre-wrap text-[var(--color-text)] text-[var(--text-small)]"
	>
		{text}
	</p>
{/if}
