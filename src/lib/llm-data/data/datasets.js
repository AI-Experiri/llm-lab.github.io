// HuggingFace dataset configurations for LLM Data Lab
// Each dataset must have: hf_id, hf_config, hf_split, format, fields

export const hfConfig = {
	// Pre-training datasets (Common Crawl based)
	fineweb: {
		hf_id: 'HuggingFaceFW/fineweb',
		hf_config: 'sample-10BT',
		hf_split: 'train',
		format: 'fineweb',
		fields: { text: 'text', url: 'url', dump: 'dump' }
	},
	fineweb_edu: {
		hf_id: 'HuggingFaceFW/fineweb-edu',
		hf_config: 'sample-10BT',
		hf_split: 'train',
		format: 'fineweb_edu',
		fields: { text: 'text', url: 'url', score: 'score' }
	},
	pile_uncopyrighted: {
		hf_id: 'monology/pile-uncopyrighted',
		hf_config: 'default',
		hf_split: 'train',
		format: 'pile',
		fields: { text: 'text', meta: 'meta' }
	},

	// Raw sources - Wikipedia
	wikipedia: {
		hf_id: 'wikimedia/wikipedia',
		hf_config: '20231101.en',
		hf_split: 'train',
		format: 'wikipedia',
		fields: { text: 'text', title: 'title', url: 'url' }
	},
	finewiki: {
		hf_id: 'HuggingFaceFW/finewiki',
		hf_config: 'en',
		hf_split: 'train',
		format: 'finewiki',
		fields: {
			text: 'text',
			title: 'title',
			url: 'url',
			date_modified: 'date_modified',
			in_language: 'in_language',
			wikidata_id: 'wikidata_id',
			bytes_html: 'bytes_html',
			wikitext: 'wikitext',
			infoboxes: 'infoboxes',
			has_math: 'has_math'
		}
	},

	// Raw sources - Books
	gutenberg: {
		hf_id: 'emozilla/pg19',
		hf_config: 'default',
		hf_split: 'train',
		format: 'gutenberg',
		fields: { text: 'text', title: 'short_book_title', url: 'url', date: 'publication_date' }
	},

	// Raw sources - Academic Papers
	arxiv: {
		hf_id: 'ccdv/arxiv-summarization',
		hf_config: 'document',
		hf_split: 'train',
		format: 'arxiv',
		fields: { text: 'article', abstract: 'abstract' }
	},

	// Raw sources - Stack Exchange
	stackexchange: {
		hf_id: 'HuggingFaceH4/stack-exchange-preferences',
		hf_config: 'default',
		hf_split: 'train',
		format: 'stackexchange',
		fields: { question: 'question', answers: 'answers', date: 'date', metadata: 'metadata' }
	},

	// Raw sources - Forum & Community
	hacker_news: {
		hf_id: 'open-index/hacker-news',
		hf_config: 'default',
		hf_split: 'train',
		format: 'hacker_news',
		first_rows_only: true,
		fields: {
			id: 'id',
			type: 'type',
			by: 'by',
			time: 'time',
			title: 'title',
			url: 'url',
			text: 'text',
			score: 'score',
			descendants: 'descendants',
			parent: 'parent',
			kids: 'kids',
			deleted: 'deleted',
			dead: 'dead'
		}
	},

	// Marin markdown conversions of raw sources
	marin_wikipedia_markdown: {
		hf_id: 'marin-community/wikipedia-markdown',
		hf_config: 'default',
		hf_split: 'train',
		format: 'wikipedia',
		fields: { text: 'text', title: 'title', url: 'url' }
	},
	marin_stackexchange_markdown: {
		hf_id: 'marin-community/stackexchange-markdown',
		hf_config: 'default',
		hf_split: 'train',
		format: 'marin_stackexchange',
		fields: { text: 'text', title: 'title', url: 'url', date: 'date_created', id: 'id' }
	},
	marin_ar5iv_no_problem_markdown: {
		hf_id: 'marin-community/ar5iv-no-problem-markdown',
		hf_config: 'default',
		hf_split: 'train',
		format: 'marin_ar5iv',
		fields: { text: 'text', id: 'id', source: 'source', format: 'format' }
	},
	marin_ar5iv_warning_markdown: {
		hf_id: 'marin-community/ar5iv-warning-markdown',
		hf_config: 'default',
		hf_split: 'train',
		format: 'marin_ar5iv',
		fields: { text: 'text', id: 'id', source: 'source', format: 'format' }
	},

	// Filtered web datasets
	atlantic_cc_sample: {
		hf_id: 'marin-community/Atlantic-CC-Sample',
		hf_config: 'default',
		hf_split: 'train',
		format: 'atlantic_cc',
		fields: {
			text: 'text',
			url: 'url',
			crawl: 'crawl',
			license: 'license',
			fasttext_score: 'fasttext_score',
			pooled_prob: 'pooled_prob',
			modernbert_prob: 'modernbert_prob',
			exact_copies: 'exact_copies',
			fuzzy_cluster_size: 'fuzzy_cluster_size'
		}
	},
	datashop_medical_qa: {
		hf_id: 'marin-community/datashop-medical-qa',
		hf_config: 'default',
		hf_split: 'train',
		format: 'datashop_qa',
		fields: { text: 'text', url: 'url', generated_text: 'generated_text' }
	},
	datashop_science_qa: {
		hf_id: 'marin-community/datashop-science-qa',
		hf_config: 'default',
		hf_split: 'train',
		format: 'datashop_qa',
		first_rows_only: true,
		fields: { text: 'text', url: 'url' }
	},
	c4: {
		hf_id: 'allenai/c4',
		hf_config: 'en',
		hf_split: 'train',
		format: 'c4',
		fields: { text: 'text', url: 'url', timestamp: 'timestamp' }
	},
	openwebtext: {
		hf_id: 'Skylion007/openwebtext',
		hf_config: 'plain_text',
		hf_split: 'train',
		format: 'openwebtext',
		fields: { text: 'text' }
	},
	open_debate_evidence_dedup: {
		hf_id: 'Hellisotherpeople/OpenDebateEvidence-Deduplicated-Anonymized',
		hf_config: 'default',
		hf_split: 'train',
		format: 'open_debate_evidence',
		first_rows_only: true,
		fields: {
			tag: 'tag',
			cite: 'cite',
			fullcite: 'fullcite',
			summary: 'summary',
			spoken: 'spoken',
			fulltext: 'fulltext',
			textLength: 'textLength',
			pocket: 'pocket',
			hat: 'hat',
			block: 'block',
			duplicateCount: 'duplicateCount',
			side: 'side',
			caselistDisplayName: 'caselistDisplayName',
			year: 'year',
			event: 'event',
			level: 'level'
		}
	},
	oyez_oral_args: {
		hf_id: 'ai-law-society-lab/oral-args-data-and-results',
		repo_json_dir: 'transcript_data/cleaned_transcripts/restructured_overlaps_removed',
		format: 'oyez_oral_args',
		fields: {
			title: 'title',
			sections: 'sections'
		}
	},
	us_scotus_oral_arguments: {
		hf_id: 'incrediblecrab/us-scotus-oral-arguments',
		hf_config: 'argument-transcripts',
		hf_split: 'train',
		format: 'scotus_transcript',
		first_rows_only: true,
		fields: {
			id: 'id',
			partition: 'partition',
			url: 'url',
			term: 'term',
			date: 'date',
			docket: 'docket',
			title: 'title',
			media_type: 'media_type',
			file_size: 'file_size',
			pages: 'pages',
			image_pages: 'image_pages',
			ocr_pages: 'ocr_pages',
			text_source: 'text_source',
			text: 'text',
			ocr_text: 'ocr_text',
			extractor: 'extractor'
		}
	},
	uk_hansard_filtered: {
		hf_id: 'common-pile/uk_hansard_filtered',
		hf_config: 'default',
		hf_split: 'train',
		format: 'uk_hansard',
		fields: {
			id: 'id',
			source: 'source',
			added: 'added',
			metadata: 'metadata',
			text: 'text'
		}
	},
	caselaw_access_project: {
		hf_id: 'common-pile/caselaw_access_project',
		hf_config: 'default',
		hf_split: 'train',
		format: 'caselaw',
		fields: {
			id: 'id',
			source: 'source',
			added: 'added',
			created: 'created',
			metadata: 'metadata',
			text: 'text'
		}
	},

	// Code datasets
	codeparrot: {
		hf_id: 'codeparrot/codeparrot-clean',
		hf_config: 'default',
		hf_split: 'train',
		format: 'codeparrot',
		fields: {
			content: 'content',
			repo_name: 'repo_name',
			path: 'path',
			license: 'license'
		}
	},
	the_stack_v2: {
		hf_id: 'bigcode/the-stack-v2',
		inaccessible: true,
		reason: 'Gated dataset - requires authentication'
	},
	starcoderdata: {
		hf_id: 'bigcode/starcoderdata',
		inaccessible: true,
		reason: 'Gated dataset - requires authentication'
	},

	// Instruction datasets
	oasst1: {
		hf_id: 'OpenAssistant/oasst1',
		hf_config: 'default',
		hf_split: 'train',
		format: 'oasst',
		fields: { text: 'text', role: 'role', lang: 'lang', message_id: 'message_id' }
	},
	alpaca: {
		hf_id: 'tatsu-lab/alpaca',
		hf_config: 'default',
		hf_split: 'train',
		format: 'alpaca',
		fields: {
			instruction: 'instruction',
			input: 'input',
			output: 'output',
			text: 'text'
		}
	},
	flan: {
		hf_id: 'Muennighoff/flan',
		hf_config: 'default',
		hf_split: 'train',
		format: 'flan',
		fields: { inputs: 'inputs', targets: 'targets', task: 'task' }
	}
};

// Dataset metadata with display names, categories, size, and last updated
export const datasetMeta = {
	// Pre-training (Common Crawl based)
	fineweb: {
		name: 'FineWeb',
		category: 'pre-training',
		size: '15T tokens',
		lastUpdated: 'May 2024'
	},
	fineweb_edu: {
		name: 'FineWeb-Edu',
		category: 'pre-training',
		size: '1.3T tokens',
		lastUpdated: 'May 2024'
	},
	pile_uncopyrighted: {
		name: 'The Pile (Uncopyrighted)',
		category: 'pre-training',
		size: '210GB',
		lastUpdated: 'Dec 2022'
	},

	// Raw sources - Wikipedia
	wikipedia: {
		name: 'Wikipedia',
		category: 'pre-training',
		size: '21GB (English)',
		lastUpdated: 'Nov 2023'
	},
	// SOURCE: https://huggingface.co/datasets/HuggingFaceFW/finewiki - Available subsets table for en (35.1 GB, 6,614,655 pages)
	// SOURCE: https://huggingface.co/api/datasets/HuggingFaceFW/finewiki - lastModified (2025-10-22)
	finewiki: {
		name: 'FineWiki (English)',
		category: 'pre-training',
		size: '6.61M pages · 35.1GB',
		lastUpdated: 'Oct 2025'
	},

	// Raw sources - Books
	gutenberg: {
		name: 'Project Gutenberg (PG-19)',
		category: 'pre-training',
		size: '11GB',
		lastUpdated: 'Sep 2019'
	},

	// Raw sources - Academic Papers
	arxiv: {
		name: 'arXiv Papers',
		category: 'pre-training',
		size: '1.1M papers',
		lastUpdated: 'Mar 2023'
	},

	// Raw sources - Stack Exchange
	stackexchange: {
		name: 'Stack Exchange',
		category: 'pre-training',
		size: '10M Q&A pairs',
		lastUpdated: 'Apr 2023'
	},

	// Raw sources - Forum & Community
	// SOURCE: https://huggingface.co/api/datasets/open-index/hacker-news/treesize/main - download size (12.4GB)
	// SOURCE: https://huggingface.co/api/datasets/open-index/hacker-news - lastModified (2026-08-23)
	hacker_news: {
		name: 'Hacker News',
		category: 'pre-training',
		size: '12.4GB download',
		lastUpdated: 'Aug 2026'
	},

	// Marin markdown conversions of raw sources
	// Download sizes are the total size of the files stored in each HuggingFace dataset repository
	// SOURCE: https://huggingface.co/datasets/marin-community/wikipedia-markdown - token count from dataset card
	// SOURCE: https://huggingface.co/api/datasets/marin-community/wikipedia-markdown/treesize/main - download size
	marin_wikipedia_markdown: {
		name: 'Marin Wikipedia (Markdown)',
		category: 'pre-training',
		size: '8.59B tokens · 11.8GB download',
		lastUpdated: 'May 2025'
	},
	// SOURCE: https://huggingface.co/datasets/marin-community/stackexchange-markdown - token count from dataset card
	// SOURCE: https://huggingface.co/api/datasets/marin-community/stackexchange-markdown/treesize/main - download size
	marin_stackexchange_markdown: {
		name: 'Marin Stack Exchange (Markdown)',
		category: 'pre-training',
		size: '20.4B tokens · 20.6GB download',
		lastUpdated: 'May 2025'
	},
	// SOURCE: https://huggingface.co/datasets/marin-community/ar5iv-no-problem-markdown - token count from dataset card
	// SOURCE: https://huggingface.co/api/datasets/marin-community/ar5iv-no-problem-markdown/treesize/main - download size
	marin_ar5iv_no_problem_markdown: {
		name: 'Marin Ar5iv No Problem (Markdown)',
		category: 'pre-training',
		size: '2.74B tokens · 3.0GB download',
		lastUpdated: 'May 2025'
	},
	// SOURCE: https://huggingface.co/datasets/marin-community/ar5iv-warning-markdown - token count from dataset card
	// SOURCE: https://huggingface.co/api/datasets/marin-community/ar5iv-warning-markdown/treesize/main - download size
	marin_ar5iv_warning_markdown: {
		name: 'Marin Ar5iv Warning (Markdown)',
		category: 'pre-training',
		size: '19.6B tokens · 14.7GB download',
		lastUpdated: 'May 2025'
	},

	// Filtered web
	// SOURCE: https://huggingface.co/datasets/marin-community/Atlantic-CC-Sample - token count from dataset card
	// SOURCE: https://huggingface.co/api/datasets/marin-community/Atlantic-CC-Sample/treesize/main - download size
	atlantic_cc_sample: {
		name: 'Atlantic-CC Sample',
		category: 'curated',
		size: '~281M tokens · 483MB download',
		lastUpdated: 'Nov 2026'
	},
	// SOURCE: https://huggingface.co/api/datasets/marin-community/datashop-medical-qa/treesize/main - download size; there is no dataset card, so no token count
	datashop_medical_qa: {
		name: 'Datashop Medical QA',
		category: 'curated',
		size: '8.6GB download',
		lastUpdated: 'Jul 2025'
	},
	// SOURCE: https://huggingface.co/api/datasets/marin-community/datashop-science-qa/treesize/main - download size; the dataset card gives no token count for the released QA data
	datashop_science_qa: {
		name: 'Datashop Science QA',
		category: 'curated',
		size: '25.2GB download',
		lastUpdated: 'May 2025'
	},
	c4: {
		name: 'C4',
		category: 'curated',
		size: '305GB',
		lastUpdated: 'Apr 2020'
	},
	openwebtext: {
		name: 'OpenWebText',
		category: 'curated',
		size: '38GB',
		lastUpdated: 'Dec 2019'
	},
	// SOURCE: https://datasets-server.huggingface.co/info?dataset=Hellisotherpeople/OpenDebateEvidence-Deduplicated-Anonymized&config=default - 756,178 rows
	// SOURCE: https://huggingface.co/api/datasets/Hellisotherpeople/OpenDebateEvidence-Deduplicated-Anonymized/treesize/main - download size (3.29GB)
	open_debate_evidence_dedup: {
		name: 'OpenDebateEvidence-Dedup',
		category: 'curated',
		size: '756K cards · 3.3GB download',
		lastUpdated: 'Aug 2026'
	},
	// SOURCE: https://huggingface.co/datasets/ai-law-society-lab/oral-args-data-and-results - 2,488 cleaned Oyez transcripts (1991-2025), CC-BY-4.0
	// SOURCE: https://huggingface.co/api/datasets/ai-law-society-lab/oral-args-data-and-results/treesize/main - download size (2.93GB)
	oyez_oral_args: {
		name: 'Oyez SCOTUS Oral Arguments',
		category: 'curated',
		size: '2,488 transcripts (1991–2025) · 2.93GB',
		lastUpdated: 'Apr 2026'
	},
	// SOURCE: https://huggingface.co/datasets/incrediblecrab/us-scotus-oral-arguments - argument-transcripts collection (6,142 files, 48.71 GB incl. PDFs)
	// SOURCE: https://huggingface.co/api/datasets/incrediblecrab/us-scotus-oral-arguments - lastModified (2026-11-30)
	us_scotus_oral_arguments: {
		name: 'US SCOTUS Oral Arguments (Official)',
		category: 'curated',
		size: '6,142 transcripts · 48.7GB (incl. PDFs)',
		lastUpdated: 'Nov 2026'
	},
	// SOURCE: https://huggingface.co/datasets/common-pile/uk_hansard_filtered - Dataset Statistics (47,909 documents, 9.6 UTF-8 GB)
	// SOURCE: https://huggingface.co/api/datasets/common-pile/uk_hansard_filtered - lastModified (2025-06-06)
	uk_hansard_filtered: {
		name: 'UK Hansard (Common Pile)',
		category: 'curated',
		size: '47.9K sessions · 9.6GB UTF-8',
		lastUpdated: 'Jun 2025'
	},
	// SOURCE: https://huggingface.co/datasets/common-pile/caselaw_access_project - Dataset Statistics (6,919,240 documents, 78 UTF-8 GB)
	// SOURCE: https://huggingface.co/api/datasets/common-pile/caselaw_access_project - lastModified (2025-06-06)
	caselaw_access_project: {
		name: 'Caselaw Access Project (Common Pile)',
		category: 'curated',
		size: '6.92M cases · 78GB UTF-8',
		lastUpdated: 'Jun 2025'
	},

	// Code
	codeparrot: {
		name: 'CodeParrot',
		category: 'code',
		size: '50GB',
		lastUpdated: 'Mar 2022'
	},
	the_stack_v2: {
		name: 'The Stack v2',
		category: 'inaccessible',
		size: '67TB',
		lastUpdated: 'Mar 2024'
	},
	starcoderdata: {
		name: 'StarCoder Data',
		category: 'inaccessible',
		size: '783GB',
		lastUpdated: 'May 2023'
	},

	// Instruction
	oasst1: {
		name: 'OpenAssistant (OASST1)',
		category: 'instruction',
		size: '66K conversations',
		lastUpdated: 'Apr 2023'
	},
	alpaca: {
		name: 'Alpaca',
		category: 'instruction',
		size: '52K instructions',
		lastUpdated: 'Mar 2023'
	},
	flan: {
		name: 'FLAN',
		category: 'instruction',
		size: '15M examples',
		lastUpdated: 'Oct 2023'
	}
};

// Category definitions
export const categories = [
	{
		id: 'pre-training',
		name: 'Pre-training',
		description: 'Large-scale web crawl data for pre-training LLMs'
	},
	{
		id: 'curated',
		name: 'Curated',
		description: 'High-quality curated text corpora'
	},
	{
		id: 'code',
		name: 'Code',
		description: 'Programming language and code datasets'
	},
	{
		id: 'instruction',
		name: 'Instruction',
		description: 'Instruction-following and fine-tuning datasets'
	},
	{
		id: 'inaccessible',
		name: 'Inaccessible',
		description: 'Gated datasets requiring authentication'
	}
];

/**
 * Fetch a random row from the first rows of a dataset split.
 * Used for datasets where HuggingFace serves only the first rows and the rows endpoint fails.
 * @param {object} config - The dataset entry from hfConfig
 * @returns {Promise<object|null>} - The sample row or null if none returned
 */
async function fetchFirstRowsSample(config) {
	const firstRowsUrl = `https://datasets-server.huggingface.co/first-rows?dataset=${config.hf_id}&config=${config.hf_config}&split=${config.hf_split}`;
	const res = await fetch(firstRowsUrl);
	const data = await res.json();

	if (data.error) {
		console.error(`Error fetching ${config.hf_id}:`, data.error);
		return null;
	}

	const rows = data.rows || [];
	return rows[Math.floor(Math.random() * rows.length)]?.row || null;
}

const repoJsonListCache = new Map();

/**
 * Fetch a random JSON file from a HuggingFace dataset repository directory.
 * Used for datasets stored as raw JSON files without a datasets-server Parquet index.
 * @param {object} config - The dataset entry from hfConfig
 * @returns {Promise<object|null>} - The parsed JSON object with file metadata or null
 */
async function fetchRepoJsonSample(config) {
	const cacheKey = `${config.hf_id}:${config.repo_json_dir}`;
	let files = repoJsonListCache.get(cacheKey);

	if (!files) {
		const treeUrl = `https://huggingface.co/api/datasets/${config.hf_id}/tree/main/${config.repo_json_dir}`;
		const treeRes = await fetch(treeUrl);
		const treeData = await treeRes.json();
		if (!Array.isArray(treeData)) {
			console.error(`Error listing files for ${config.hf_id}:`, treeData);
			return null;
		}
		files = treeData
			.filter((entry) => entry.type === 'file' && entry.path?.endsWith('.json'))
			.map((entry) => entry.path);
		repoJsonListCache.set(cacheKey, files);
	}

	if (files.length === 0) return null;

	const chosenPath = files[Math.floor(Math.random() * files.length)];
	const rawUrl = `https://huggingface.co/datasets/${config.hf_id}/resolve/main/${chosenPath}`;
	const fileRes = await fetch(rawUrl);
	const data = await fileRes.json();

	return {
		...data,
		file_path: chosenPath,
		source_url: rawUrl
	};
}

/**
 * Fetch a random sample from a HuggingFace dataset
 * @param {string} datasetKey - The key of the dataset in hfConfig
 * @returns {Promise<object|null>} - The sample row or null if failed
 */
export async function fetchRandomSample(datasetKey) {
	const config = hfConfig[datasetKey];
	if (!config || config.inaccessible) {
		return null;
	}

	try {
		if (config.repo_json_dir) {
			return await fetchRepoJsonSample(config);
		}

		if (config.first_rows_only) {
			return await fetchFirstRowsSample(config);
		}

		// First get the total number of rows
		const infoUrl = `https://datasets-server.huggingface.co/info?dataset=${config.hf_id}&config=${config.hf_config}`;
		const infoRes = await fetch(infoUrl);
		const info = await infoRes.json();

		const total = info?.dataset_info?.splits?.[config.hf_split]?.num_examples || 1000;

		// Pick a random offset (limit to first 10000 for performance)
		const maxOffset = Math.min(total, 10000);
		const offset = Math.floor(Math.random() * maxOffset);

		// Fetch one row at that offset
		const rowsUrl = `https://datasets-server.huggingface.co/rows?dataset=${config.hf_id}&config=${config.hf_config}&split=${config.hf_split}&offset=${offset}&length=1`;
		const rowsRes = await fetch(rowsUrl);
		const data = await rowsRes.json();

		if (data.error) {
			console.error(`Error fetching ${datasetKey}:`, data.error);
			return null;
		}

		return data.rows?.[0]?.row || null;
	} catch (error) {
		console.error(`Failed to fetch sample from ${datasetKey}:`, error);
		return null;
	}
}

/**
 * Get all datasets for a specific category
 * @param {string} categoryId - The category ID
 * @returns {Array} - Array of dataset keys in that category
 */
export function getDatasetsByCategory(categoryId) {
	return Object.entries(datasetMeta)
		.filter(([, meta]) => meta.category === categoryId)
		.map(([key]) => key);
}

/**
 * Get metadata for a specific dataset
 * @param {string} datasetKey - The dataset key
 * @returns {object|null} - The dataset metadata or null
 */
export function getDatasetMeta(datasetKey) {
	return datasetMeta[datasetKey] || null;
}
