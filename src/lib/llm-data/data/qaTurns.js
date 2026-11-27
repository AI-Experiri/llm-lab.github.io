// ABOUTME: Splits question-and-answer dialogue text into ordered turns
// ABOUTME: Recognizes "Question:" / "Answer:" labels and recurring "Speaker:" line prefixes

const linePrefix = /^([A-Z][^:\n]{0,30}):\s*/;
const questionLabel = /^(Question|Q)( ?\d+)?$/;
const answerLabel = /^(Answer|A)( ?\d+)?$/;

function labelKind(label) {
	if (questionLabel.test(label)) return 'question';
	if (answerLabel.test(label)) return 'answer';
	return null;
}

// Reads the "Speaker:" and "Question:" / "Answer:" prefixes from the start of a line
function readLine(line) {
	const first = line.match(linePrefix);
	if (!first) return { speaker: '', kind: null, text: line };

	const rest = line.slice(first[0].length);
	const firstKind = labelKind(first[1]);
	if (firstKind) return { speaker: '', kind: firstKind, text: rest };

	const second = rest.match(linePrefix);
	const secondKind = second ? labelKind(second[1]) : null;
	return {
		speaker: first[1],
		kind: secondKind,
		text: secondKind ? rest.slice(second[0].length) : rest
	};
}

/**
 * Parse dialogue text into turns
 * @param {string} dialogue - Text where each turn starts on its own line
 * @returns {Array<{kind: 'question'|'answer'|'text', speaker: string, text: string}>} - Turns in order;
 *   'text' holds any lines that come before the first question or answer
 */
export function parseQATurns(dialogue) {
	const lines = (dialogue || '')
		.replace(/\*\*/g, '')
		.split('\n')
		.map((line) => ({ raw: line.trim(), ...readLine(line.trim()) }));

	const speakerCounts = {};
	for (const { speaker } of lines) {
		if (speaker) speakerCounts[speaker] = (speakerCounts[speaker] || 0) + 1;
	}

	// Whoever speaks first asks; turns without a "Question:" / "Answer:" label take their kind from the speaker
	let asker;
	const turns = [];
	for (const line of lines) {
		const previous = turns[turns.length - 1];
		const startsTurn = line.kind || speakerCounts[line.speaker] > 1;

		if (startsTurn) {
			asker ??= line.speaker;
			const kind = line.kind || (line.speaker === asker ? 'question' : 'answer');
			turns.push({ kind, speaker: line.speaker, text: line.text });
		} else if (previous) {
			previous.text += `\n${line.raw}`;
		} else if (line.raw) {
			turns.push({ kind: 'text', speaker: '', text: line.raw });
		}
	}

	return turns.map((turn) => ({ ...turn, text: turn.text.trim() }));
}
