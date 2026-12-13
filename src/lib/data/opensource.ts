// Open-source contributions, hand-picked. Only list things that are already public.
// The build refreshes stars, states, titles and diffstats from GitHub; the values here
// are the fallback if GitHub can't be reached.

export type OssKind = 'issue' | 'pr' | 'comment' | 'commit';
export type OssState = 'open' | 'closed' | 'merged';

export type OssItem = {
	kind: OssKind;
	number: number | string; // a sha for commits
	title: string;
	state: OssState;
	url: string;
	add?: number; // PRs only
	del?: number;
	date?: string; // merge date for merged PRs
	note?: string; // for comments: what the contribution was
};

// A published GitHub security advisory where I'm credited.
export type OssAdvisory = {
	ghsa: string;
	cve: string | null; // null until GitHub assigns it
	summary: string;
	severity: 'low' | 'moderate' | 'high' | 'critical';
	cvss: number;
	vector: string;
	cwe: { id: string; name: string };
	patched: string[];
	published: string;
	credit: string;
	url: string;
};

export type OssRepo = {
	repo: string; // owner/name
	desc: string;
	stars: number;
	lang: string;
	advisory?: OssAdvisory;
	items: OssItem[];
};

const gh = (repo: string, kind: 'issues' | 'pull', n: number) => `https://github.com/${repo}/${kind}/${n}`;

// Newest first, by repo and by item.
export const ossRepos: OssRepo[] = [
	{
		repo: 'themetalfleece/neogma',
		desc: 'Define models with decorators and run fully type-safe queries against Neo4j',
		stars: 160,
		lang: 'TypeScript',
		advisory: {
			ghsa: 'GHSA-qc7v-72fw-pxp7',
			cve: null,
			summary: 'Cypher injection via \\u0060 unicode-escape bypass of escapeCypherIdentifier',
			severity: 'high',
			cvss: 8.8,
			vector: 'CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H',
			cwe: { id: 'CWE-943', name: 'Improper Neutralization of Special Elements in Data Query Logic' },
			patched: ['1.16.2', '2.0.6'],
			published: '2026-12-07',
			credit: 'reporter · fix co-author',
			url: 'https://github.com/themetalfleece/neogma/security/advisories/GHSA-qc7v-72fw-pxp7'
		},
		items: [
			{
				kind: 'commit',
				number: 'fe2c559',
				title: 'Fix the unicode-escape bypass in identifier escaping',
				state: 'merged',
				url: 'https://github.com/themetalfleece/neogma/commit/fe2c559037c95c676f205bd05a78d9ff89c64722',
				add: 124,
				del: 11,
				date: '2026-12-07'
			}
		]
	},
	{
		repo: 'sdith/sdith',
		desc: 'SD-in-the-Head Digital Signature Scheme',
		stars: 10,
		lang: 'C',
		items: [
			{ kind: 'pr', number: 10, title: 'fix misaligned load in sdith_verify and matrix_vector_product_f2_avx2', state: 'open', url: gh('sdith/sdith', 'pull', 10), add: 14, del: 6 },
			{ kind: 'issue', number: 9, title: 'Misaligned load UB in sdith_verify and AVX2 matrix-vector product', state: 'open', url: gh('sdith/sdith', 'issues', 9) }
		]
	},
	{
		repo: 'microsoft/PQCrypto-LWEKE',
		desc: 'FrodoKEM: Learning with Errors key encapsulation',
		stars: 174,
		lang: 'C',
		items: [
			{
				kind: 'comment',
				number: 36,
				title: 'Undefined behavior in the FrodoKEM reference implementation',
				state: 'open',
				url: 'https://github.com/microsoft/PQCrypto-LWEKE/issues/36#issuecomment-7369988490',
				note: 'traced a misaligned sk load in decaps, offered a fix'
			}
		]
	},
	{
		repo: 'sayanarijit/xplr',
		desc: 'A hackable, minimal, fast TUI file explorer',
		stars: 4860,
		lang: 'Rust',
		items: [
			{ kind: 'pr', number: 737, title: 'Fix crash when tab completing an empty string', state: 'merged', url: gh('sayanarijit/xplr', 'pull', 737), add: 1, del: 1, date: '2025-01-30' }
		]
	},
	{
		repo: 'yorukot/superfile',
		desc: 'Pretty fancy and modern terminal file manager',
		stars: 24199,
		lang: 'Go',
		items: [
			{ kind: 'pr', number: 576, title: 'Fix crash when searching on WSL mounted drives', state: 'merged', url: gh('yorukot/superfile', 'pull', 576), add: 4, del: 5, date: '2025-01-28' },
			{ kind: 'issue', number: 551, title: 'Crash when searching on a mounted drive (WSL)', state: 'closed', url: gh('yorukot/superfile', 'issues', 551) }
		]
	}
];
