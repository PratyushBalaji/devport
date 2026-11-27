// Build-time GitHub data. Everything here runs while the site is prerendered, so the
// deployed site is static. Each piece falls back to the snapshot if GitHub can't be reached.
// Set GITHUB_TOKEN (read-only, public repos) to avoid rate limits and to get the
// contribution calendar, which needs the GraphQL API.
import { GITHUB_TOKEN } from '$app/env/private';
import { snapshot } from '#lib/data/snapshot.ts';

const OWNER = 'PratyushBalaji';
const FEATURED = ['One-Line-Leets', 'trainset-tracker', 'chennai-metro-ridership-tracker', 'cryptor', 'BMTC-API'];
const LANGUAGE_REPOS = [
	...FEATURED,
	'chennai-metro-ridership-visualisation',
	'BMTC-Visualisation'
];
const LEETS_RAW = `https://raw.githubusercontent.com/${OWNER}/One-Line-Leets/main/.github/misc`;

export type Commit = {
	repo: string;
	sha: string;
	msg: string;
	date: string;
	url: string;
	bot?: boolean;
	add?: number;
	del?: number;
};

export type Lang = { name: string; key: string; pct: number };

export type Leets = {
	total: number;
	explained: number;
	byDifficulty: { easy: [number, number]; medium: [number, number]; hard: [number, number] };
	solved: { id: number; d: 'e' | 'm' | 'h' }[];
	latest: {
		id: number;
		title: string;
		difficulty: string;
		sha: string;
		msg: string;
		date: string;
		url: string;
	} | null;
};

export type GitHubData = {
	live: boolean;
	commits: Record<string, Commit[]>;
	recent: Commit[];
	languages: Lang[];
	contrib: { total: number; start: string; levels: number[] };
	leets: Leets;
};

function headers(): HeadersInit {
	const h: Record<string, string> = {
		Accept: 'application/vnd.github+json',
		'User-Agent': 'devport-build'
	};
	if (GITHUB_TOKEN) h.Authorization = `Bearer ${GITHUB_TOKEN}`;
	return h;
}

async function gh<T>(path: string): Promise<T> {
	const res = await fetch(`https://api.github.com${path}`, { headers: headers() });
	if (!res.ok) throw new Error(`GitHub ${path}: ${res.status}`);
	return res.json() as Promise<T>;
}

type ApiCommit = {
	sha: string;
	html_url: string;
	author: { login: string; type: string } | null;
	commit: { message: string; author: { name: string; date: string } };
	stats?: { additions: number; deletions: number };
};

const toCommit = (repo: string, c: ApiCommit): Commit => ({
	repo,
	sha: c.sha.slice(0, 7),
	msg: c.commit.message.split('\n')[0],
	date: c.commit.author.date,
	url: c.html_url,
	bot:
		c.author?.type === 'Bot' ||
		/\[bot\]/.test(c.author?.login ?? c.commit.author.name) ||
		/^chore\(data\)/.test(c.commit.message)
});

// Commits never shown anywhere on the site. One-Line-Leets' CI writes a `table:` commit
// after every solution, which would otherwise bury the `soln:` commits.
const isNoise = (c: Commit) => c.repo === 'One-Line-Leets' && /^table:/.test(c.msg);

async function getCommits(): Promise<Record<string, Commit[]>> {
	const out: Record<string, Commit[]> = {};
	await Promise.all(
		FEATURED.map(async (repo) => {
			try {
				const list = await gh<ApiCommit[]>(`/repos/${OWNER}/${repo}/commits?per_page=30`);
				out[repo] = list.map((c) => toCommit(repo, c)).filter((c) => !isNoise(c));
			} catch {
				out[repo] = snapshot.commits[repo] ?? [];
			}
		})
	);
	return out;
}

async function getRecent(commits: Record<string, Commit[]>): Promise<Commit[]> {
	const human = Object.values(commits)
		.flat()
		.filter((c) => !c.bot)
		.sort((a, b) => b.date.localeCompare(a.date))
		.slice(0, 3);
	if (!human.length) return snapshot.recent;
	return Promise.all(
		human.map(async (c) => {
			try {
				const full = await gh<ApiCommit>(`/repos/${OWNER}/${c.repo}/commits/${c.sha}`);
				return { ...c, add: full.stats?.additions, del: full.stats?.deletions };
			} catch {
				return c;
			}
		})
	);
}

const LANG_KEYS: Record<string, string> = {
	Python: 'python',
	Svelte: 'svelte',
	TypeScript: 'ts',
	JavaScript: 'js',
	'C++': 'cpp'
};

async function getLanguages(): Promise<Lang[]> {
	try {
		const totals: Record<string, number> = {};
		const all = await Promise.all(
			LANGUAGE_REPOS.map((r) => gh<Record<string, number>>(`/repos/${OWNER}/${r}/languages`))
		);
		for (const langs of all)
			for (const [name, bytes] of Object.entries(langs)) {
				const key = LANG_KEYS[name] ? name : 'other';
				totals[key] = (totals[key] ?? 0) + bytes;
			}
		const sum = Object.values(totals).reduce((a, b) => a + b, 0);
		const named = Object.entries(totals)
			.filter(([k]) => k !== 'other')
			.sort((a, b) => b[1] - a[1])
			.map(([name, bytes]) => ({
				name: name.toLowerCase(),
				key: LANG_KEYS[name],
				pct: Math.round((bytes / sum) * 1000) / 10
			}));
		const other = Math.round(((totals.other ?? 0) / sum) * 1000) / 10;
		return other > 0 ? [...named, { name: 'other', key: 'other', pct: other }] : named;
	} catch {
		return snapshot.languages;
	}
}

async function getContrib(): Promise<GitHubData['contrib']> {
	if (!GITHUB_TOKEN) return snapshot.contrib;
	try {
		const query = `{ user(login: "${OWNER}") { contributionsCollection { contributionCalendar {
			totalContributions weeks { contributionDays { contributionCount date } } } } } }`;
		const res = await fetch('https://api.github.com/graphql', {
			method: 'POST',
			headers: headers(),
			body: JSON.stringify({ query })
		});
		const json = await res.json();
		const cal = json.data.user.contributionsCollection.contributionCalendar;
		const days: { contributionCount: number; date: string }[] = cal.weeks.flatMap(
			(w: { contributionDays: unknown[] }) => w.contributionDays
		);
		const level = (n: number) => (n === 0 ? 0 : n < 3 ? 1 : n < 6 ? 2 : n < 10 ? 3 : 4);
		return {
			total: cal.totalContributions,
			start: days[0].date,
			levels: days.map((d) => level(d.contributionCount))
		};
	} catch {
		return snapshot.contrib;
	}
}

async function getLeets(commits: Commit[]): Promise<Leets> {
	try {
		const [csv, problems] = await Promise.all([
			fetch(`${LEETS_RAW}/table.csv`).then((r) => r.text()),
			fetch(`${LEETS_RAW}/problems.json`).then((r) => r.json())
		]);
		const info = new Map<number, { level: number; title: string }>();
		for (const p of problems.stat_status_pairs)
			info.set(p.stat.frontend_question_id, { level: p.difficulty.level, title: p.stat.question__title });

		const rows = csv
			.trim()
			.split('\n')
			.slice(1)
			.map((l: string) => l.split(','));
		const solved = rows
			.filter((r: string[]) => r[1]?.trim() === 'SOLVED')
			.map((r: string[]) => parseInt(r[0], 10))
			.sort((a: number, b: number) => a - b)
			.map((id: number) => ({ id, d: (['e', 'm', 'h'][(info.get(id)?.level ?? 1) - 1] as 'e' | 'm' | 'h') }));
		const explained = rows.filter((r: string[]) => r[2]?.trim() === 'EXPLAINED').length;

		const count = (lv: number) => [...info.values()].filter((p) => p.level === lv).length;
		const solvedAt = (d: string) => solved.filter((s) => s.d === d).length;

		const solnCommit = commits.find((c) => /^soln:\s*\d+/.test(c.msg));
		let latest: Leets['latest'] = snapshot.leets.latest;
		if (solnCommit) {
			const id = parseInt(solnCommit.msg.match(/\d+/)![0], 10);
			const p = info.get(id);
			latest = {
				id,
				title: p?.title ?? `Problem ${id}`,
				difficulty: ['easy', 'medium', 'hard'][(p?.level ?? 1) - 1],
				sha: solnCommit.sha,
				msg: solnCommit.msg,
				date: solnCommit.date,
				url: solnCommit.url
			};
		}

		return {
			total: info.size,
			explained,
			byDifficulty: {
				easy: [solvedAt('e'), count(1)],
				medium: [solvedAt('m'), count(2)],
				hard: [solvedAt('h'), count(3)]
			},
			solved,
			latest
		};
	} catch {
		return snapshot.leets;
	}
}

let cached: Promise<GitHubData> | undefined;

// Memoised so every prerendered page shares one set of requests.
export function getGitHubData(): Promise<GitHubData> {
	cached ??= (async () => {
		const commits = await getCommits();
		const [recent, languages, contrib, leets] = await Promise.all([
			getRecent(commits),
			getLanguages(),
			getContrib(),
			getLeets(commits['One-Line-Leets'] ?? [])
		]);
		return { live: true, commits, recent, languages, contrib, leets };
	})();
	return cached;
}
