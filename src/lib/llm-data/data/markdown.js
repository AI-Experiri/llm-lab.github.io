// ABOUTME: Markdown detection and block/inline parser for dataset sample rendering
// ABOUTME: Produces structured AST nodes so Svelte components can render markdown without raw HTML injection

const STRONG_MARKDOWN_PATTERNS = [
	/^#{1,6}\s+\S/m,
	/^```[\w-]*\s*$/m,
	/^\|.+\|\s*\n\|[\s:|-]+\|/m,
	/\[[^\]\n]+\]\(https?:\/\/[^)\s]+\)/,
	/^>\s+\S/m
];

const SECONDARY_MARKDOWN_PATTERNS = [
	/^\s*[-*+]\s+\S/m,
	/^\s*\d+\.\s+\S/m,
	/\*\*[^*\n]+\*\*/,
	/`[^`\n]+`/,
	/^---+\s*$/m
];

/**
 * Heuristically detect whether a text string contains Markdown formatting.
 * @param {string} text
 * @returns {boolean}
 */
export function looksLikeMarkdown(text) {
	if (!text || typeof text !== 'string') return false;
	for (const pattern of STRONG_MARKDOWN_PATTERNS) {
		if (pattern.test(text)) return true;
	}
	let secondaryHits = 0;
	for (const pattern of SECONDARY_MARKDOWN_PATTERNS) {
		if (pattern.test(text)) {
			secondaryHits += 1;
			if (secondaryHits >= 2) return true;
		}
	}
	return false;
}

const INLINE_TOKEN_RE =
	/`([^`\n]+)`|\[([^\]\n]+)\]\((https?:\/\/[^)\s]+)\)|\*\*([^*\n]+)\*\*|~~([^~\n]+)~~|\*([^*\n]+)\*/g;

/**
 * Parse inline markdown spans (code, links, bold, strikethrough, italic) into render tokens.
 * @param {string} text
 * @returns {Array<{type: string, value?: string, text?: string, href?: string}>}
 */
export function parseInlineMarkdown(text) {
	if (!text) return [];
	const tokens = [];
	let lastIndex = 0;

	for (const match of text.matchAll(INLINE_TOKEN_RE)) {
		const idx = match.index ?? 0;
		if (idx > lastIndex) {
			tokens.push({ type: 'text', value: text.slice(lastIndex, idx) });
		}

		if (match[1] !== undefined) {
			tokens.push({ type: 'code', value: match[1] });
		} else if (match[2] !== undefined && match[3] !== undefined) {
			tokens.push({ type: 'link', text: match[2], href: match[3] });
		} else if (match[4] !== undefined) {
			tokens.push({ type: 'bold', value: match[4] });
		} else if (match[5] !== undefined) {
			tokens.push({ type: 'strike', value: match[5] });
		} else if (match[6] !== undefined) {
			tokens.push({ type: 'italic', value: match[6] });
		}

		lastIndex = idx + match[0].length;
	}

	if (lastIndex < text.length) {
		tokens.push({ type: 'text', value: text.slice(lastIndex) });
	}

	return tokens;
}

function splitTableRow(line) {
	const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '');
	return trimmed.split('|').map((cell) => cell.trim());
}

function isTableSeparator(line) {
	const trimmed = line.trim();
	if (!trimmed.includes('|') || !trimmed.includes('-')) return false;
	return /^\|?[\s:|-]+\|?$/.test(trimmed);
}

/**
 * Parse a Markdown document into block-level AST nodes.
 * @param {string} text
 * @returns {Array<object>}
 */
export function parseMarkdownBlocks(text) {
	if (!text || typeof text !== 'string') return [];

	const lines = text.replace(/\r\n/g, '\n').split('\n');
	const blocks = [];
	let i = 0;

	while (i < lines.length) {
		const line = lines[i];
		const trimmed = line.trim();

		// Skip blank lines
		if (!trimmed) {
			i += 1;
			continue;
		}

		// Fenced code block
		const fenceMatch = trimmed.match(/^```([\w-]*)\s*$/);
		if (fenceMatch) {
			const lang = fenceMatch[1] || '';
			const codeLines = [];
			i += 1;
			while (i < lines.length && !lines[i].trim().startsWith('```')) {
				codeLines.push(lines[i]);
				i += 1;
			}
			if (i < lines.length) i += 1;
			blocks.push({ type: 'code', lang, code: codeLines.join('\n') });
			continue;
		}

		// ATX Heading
		const headingMatch = trimmed.match(/^(#{1,6})\s+(.+?)\s*#*$/);
		if (headingMatch) {
			blocks.push({
				type: 'heading',
				level: headingMatch[1].length,
				tokens: parseInlineMarkdown(headingMatch[2])
			});
			i += 1;
			continue;
		}

		// Horizontal rule
		if (/^(?:---+|\*\*\*+|___+)$/.test(trimmed)) {
			blocks.push({ type: 'hr' });
			i += 1;
			continue;
		}

		// GFM Table
		if (trimmed.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
			const headers = splitTableRow(line).map((cell) => parseInlineMarkdown(cell));
			const rows = [];
			i += 2;
			while (i < lines.length && lines[i].trim().includes('|')) {
				const rowCells = splitTableRow(lines[i]);
				if (rowCells.some((c) => c.length > 0)) {
					rows.push(rowCells.map((cell) => parseInlineMarkdown(cell)));
				}
				i += 1;
			}
			blocks.push({ type: 'table', headers, rows });
			continue;
		}

		// Blockquote
		if (trimmed.startsWith('>')) {
			const quoteLines = [];
			while (i < lines.length && lines[i].trim().startsWith('>')) {
				quoteLines.push(parseInlineMarkdown(lines[i].trim().replace(/^>\s?/, '')));
				i += 1;
			}
			blocks.push({ type: 'blockquote', lines: quoteLines });
			continue;
		}

		// Unordered list
		if (/^\s*[-*+]\s+\S/.test(line)) {
			const items = [];
			while (i < lines.length && /^\s*[-*+]\s+\S/.test(lines[i])) {
				items.push(parseInlineMarkdown(lines[i].replace(/^\s*[-*+]\s+/, '')));
				i += 1;
			}
			blocks.push({ type: 'list', ordered: false, items });
			continue;
		}

		// Ordered list
		if (/^\s*\d+\.\s+\S/.test(line)) {
			const items = [];
			while (i < lines.length && /^\s*\d+\.\s+\S/.test(lines[i])) {
				items.push(parseInlineMarkdown(lines[i].replace(/^\s*\d+\.\s+/, '')));
				i += 1;
			}
			blocks.push({ type: 'list', ordered: true, items });
			continue;
		}

		// Paragraph: accumulate until blank line or next block construct
		const paraLines = [];
		while (i < lines.length) {
			const cur = lines[i];
			const curTrim = cur.trim();
			if (
				!curTrim ||
				/^```/.test(curTrim) ||
				/^#{1,6}\s+/.test(curTrim) ||
				/^(?:---+|\*\*\*+|___+)$/.test(curTrim) ||
				curTrim.startsWith('>') ||
				/^\s*[-*+]\s+\S/.test(cur) ||
				/^\s*\d+\.\s+\S/.test(cur) ||
				(curTrim.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
			) {
				break;
			}
			paraLines.push(cur);
			i += 1;
		}
		if (paraLines.length > 0) {
			blocks.push({
				type: 'paragraph',
				tokens: parseInlineMarkdown(paraLines.join('\n'))
			});
		}
	}

	return blocks;
}
