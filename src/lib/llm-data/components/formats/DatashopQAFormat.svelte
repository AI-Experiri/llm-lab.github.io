<!-- ABOUTME: Sample view for Datashop QA datasets -->
<!-- ABOUTME: Shows the dialogue as question and answer turns, with the source web page when the row has one -->

<script>
	import MarkdownContent from '../MarkdownContent.svelte';
	import { parseQATurns } from '$lib/llm-data/data/qaTurns.js';

	let { sample } = $props();

	const url = $derived(sample?.url || '');
	// Medical QA keeps the dialogue in generated_text and the source page in text;
	// Science QA keeps the dialogue in text and has no source page
	const hasGeneratedText = $derived(typeof sample?.generated_text === 'string');
	const dialogue = $derived(hasGeneratedText ? sample.generated_text : sample?.text || '');
	const sourceText = $derived(hasGeneratedText ? sample?.text || '' : '');
	const turns = $derived(parseQATurns(dialogue));
	const questionCount = $derived(turns.filter((turn) => turn.kind === 'question').length);

	const turnStyles = {
		question: { box: 'border-l-4 border-indigo-500', label: 'text-indigo-400', name: 'Question' },
		answer: { box: 'border-l-4 border-emerald-500', label: 'text-emerald-400', name: 'Answer' },
		text: { box: 'border border-[var(--color-secondary)]', label: '', name: '' }
	};
</script>

<div class="space-y-3">
	<!-- Metadata badges -->
	<div class="flex flex-wrap items-center gap-2">
		<span
			class="rounded-full border border-teal-700/50 bg-teal-900/40 px-2 py-0.5 text-[var(--text-tiny)] text-teal-300"
		>
			Datashop QA
		</span>
		{#if questionCount > 0}
			<span
				class="rounded-full border border-indigo-700/50 bg-indigo-900/40 px-2 py-0.5 text-[var(--text-tiny)] text-indigo-300"
			>
				{questionCount}
				{questionCount === 1 ? 'question' : 'questions'}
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

	<!-- Dialogue -->
	{#if turns.length === 0}
		<p class="text-[var(--color-muted)] text-[var(--text-small)]">This row has no dialogue text.</p>
	{:else}
		<div class="max-h-[32rem] space-y-2 overflow-y-auto">
			{#each turns as turn, i (i)}
				{@const style = turnStyles[turn.kind]}
				<div class="rounded-lg bg-[var(--color-bg)] p-3 {style.box}">
					{#if style.name}
						<p class="mb-1 text-[var(--text-tiny)] {style.label}">
							{style.name}{#if turn.speaker}
								<span class="text-[var(--color-muted)]"> · {turn.speaker}</span>
							{/if}
						</p>
					{/if}
					{#if turn.kind === 'text'}
						<p
							class="break-words whitespace-pre-wrap text-[var(--color-muted)] text-[var(--text-small)]"
						>
							{turn.text}
						</p>
					{:else}
						<MarkdownContent text={turn.text} />
					{/if}
				</div>
			{/each}
		</div>
	{/if}

	<!-- Source web page -->
	{#if sourceText}
		<details class="group">
			<summary
				class="flex cursor-pointer items-center gap-2 text-[var(--color-primary)] text-[var(--text-small)] transition-colors hover:text-pink-400"
			>
				<span class="transition-transform group-open:rotate-90">+</span>
				Source Web Page Text
			</summary>
			<div class="mt-2 rounded-lg border border-[var(--color-secondary)] bg-[var(--color-bg)] p-3">
				<p
					class="max-h-64 overflow-y-auto break-words whitespace-pre-wrap text-[var(--color-text)] text-[var(--text-small)]"
				>
					{sourceText}
				</p>
			</div>
		</details>
	{/if}
</div>
