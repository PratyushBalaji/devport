export type Section = { h: string; paras?: string[]; bullets?: string[] };

export type Project = {
	slug: string;
	repo?: string; // GitHub repo name, exact case; omit for projects with no public repo
	label?: string; // card title when there's no repo
	name: string;
	card: string; // one line for the home-page card
	desc: string; // the repo-style description on the project page
	when: string;
	status: string;
	tone: 'live' | 'amber' | 'muted';
	tags: string[];
	stats: { v: string; k: string }[];
	live?: string;
	sections: Section[];
};

// The One-Line-Leets card is special (problem map), so it sits apart from `featured`.
export const leets: Project = {
	slug: 'one-line-leets',
	repo: 'One-Line-Leets',
	name: 'One-Line-Leets',
	card: 'LeetCode where every solution is a single Python expression.',
	desc: 'Solving LeetCode problems in a single pythonic expression.',
	when: 'ongoing',
	status: 'active',
	tone: 'live',
	tags: ['python', 'functional programming', 'github actions'],
	stats: [],
	sections: [
		{
			h: 'the rule',
			paras: [
				'Each solution file holds exactly one line of solution code, and that line must be a single expression. `x=1; y=2; return x+y` is technically one line, but three expressions, so it does not count. A nine-bracket lambda chain does.'
			]
		},
		{
			h: 'why',
			paras: [
				'It started with problems that happened to have elegant one-return solutions. Learning functional programming in Racket at Waterloo turned it into a deliberate challenge.'
			]
		},
		{
			h: 'how it is tracked',
			bullets: [
				'A GitHub Actions workflow updates the solutions table on every new solution.',
				'Some solutions come with written explanations of how the expression works.',
				'The map above places every LeetCode problem by number; each lit square is one solved in one line.'
			]
		}
	]
};

export const featured: Project[] = [
	{
		slug: 'trainset-tracker',
		repo: 'trainset-tracker',
		name: 'Namma Metro Trainset Tracker',
		card: 'Every Bengaluru metro trainset, from procurement to passenger service.',
		desc: 'A timeline from rolling stock procurement to induction.',
		when: 'aug 2026 – present',
		status: 'live',
		tone: 'live',
		live: 'https://trainset-tracker.vercel.app/',
		tags: ['sveltekit', 'typescript', 'json', 'vercel'],
		stats: [
			{ v: '102', k: 'trainsets ordered' },
			{ v: '600+', k: 'sources' },
			{ v: '5', k: 'lines' }
		],
		sections: [
			{
				h: 'what it is',
				paras: [
					'A public tracker for Bengaluru metro trains, from procurement through delivery and testing to passenger service, including the deadlines that were missed along the way.'
				]
			},
			{
				h: 'what is in it',
				bullets: [
					'102 ordered trainsets across 2 tracked contracts; 38 documented individually, 57 legacy trains counted separately.',
					'Every milestone is tied to a source, and uncertain dates are marked as uncertain.',
					'Lifecycle playback from Nov 2023, timelines for 5 lines, and stats on delivery rates, waiting periods and deadline slippage.'
				]
			},
			{
				h: 'how it is built',
				paras: [
					'The data is researched and curated by hand from 600+ sources into structured JSON, then rendered by a SvelteKit site on Vercel.'
				]
			}
		]
	},
	{
		slug: 'chennai-metro',
		repo: 'chennai-metro-ridership-tracker',
		name: 'Chennai Metro Data Aggregator',
		card: 'Reverse-engineered CMRL APIs and a daily archive of Chennai Metro ridership.',
		desc: 'Building and maintaining a dataset of Chennai Metro ridership through time.',
		when: 'jan 2026 – present',
		status: 'wip',
		tone: 'amber',
		tags: ['python', 'streamlit', 'bruno', 'github actions', 'pytest'],
		stats: [
			{ v: 'daily', k: 'archival since jan 2026' },
			{ v: '3', k: 'data streams' }
		],
		sections: [
			{
				h: 'why',
				paras: [
					'CMRL publishes recent passenger-flow numbers but no historical archive, so I reverse-engineered the undocumented APIs behind them and started keeping one.'
				]
			},
			{
				h: 'how it works',
				bullets: [
					'Python ETL for ridership, parking, and peak-hour peak-direction traffic.',
					'A scheduled GitHub Actions job archives the data every day, running since January 2026.',
					'A public Streamlit dashboard visualises the archive; a SvelteKit rewrite is in progress.'
				]
			},
			{
				h: 'testing',
				paras: [
					'pytest against recorded responses and expected CSVs, covering schema changes, replay and idempotence, conflicting fields, duplicates, HTTP and write failures, and archive preservation.'
				]
			}
		]
	},
	{
		slug: 'cryptor',
		repo: 'cryptor',
		name: 'Cryptor',
		card: 'Password-based file encryption with tamper and truncation detection.',
		desc: 'A password-based file encryption CLI.',
		when: 'oct 2026 – present',
		status: 'cli',
		tone: 'muted',
		tags: ['c++17', 'libsodium', 'cli11', 'github actions'],
		stats: [
			{ v: 'argon2id', k: 'kdf' },
			{ v: 'xchacha20-poly1305', k: 'stream' },
			{ v: '64 KiB', k: 'chunks' }
		],
		sections: [
			{
				h: 'what it does',
				paras: [
					'Encrypts files with a password using Argon2id key derivation and libsodium’s XChaCha20-Poly1305 secretstream, in 64 KiB chunks.'
				],
				bullets: [
					'Versioned 64-byte binary header with authenticated metadata.',
					'Detects tampering and truncation before trusting any output.',
					'Atomic writes, and secrets wiped from memory via RAII.'
				]
			},
			{
				h: 'how I got here',
				paras: [
					'It grew in steps: a self-written repeating-key XOR, then derived-key and keystream experiments, then real authenticated encryption. Along the way I evaluated why an experimental deterministic salt/nonce mode is risky (nonce reuse).'
				]
			},
			{
				h: 'testing',
				paras: [
					'Integration and regression tests cover round trips, boundaries, wrong passwords, corrupted ciphertext and destination handling. CI runs on Ubuntu.'
				]
			}
		]
	},
	{
		slug: 'bmtc-api',
		repo: 'BMTC-API',
		name: 'BMTC API Documentation',
		card: 'Unofficial docs for the reverse-engineered Namma BMTC bus API.',
		desc: 'Unofficial documentation made by reverse-engineering the Namma BMTC API.',
		when: 'may 2025',
		status: 'docs',
		tone: 'muted',
		tags: ['bruno', 'markdown', 'reverse engineering'],
		stats: [{ v: '~18', k: 'endpoints' }],
		sections: [
			{
				h: 'why',
				paras: [
					'The Namma BMTC app showed a bus in one place on the booking screen and somewhere else on the live map. Finding out why meant reading the API itself.'
				]
			},
			{
				h: 'what I documented',
				bullets: [
					'About 18 undocumented endpoints: routes, stops, fares, timetables, route geometry and live vehicles.',
					'How route, stop and vehicle IDs disagree across API versions. For example, routeparentid is passed as routeid to another call, which then returns a different routeid for later requests.'
				]
			},
			{
				h: 'what came next',
				paras: [
					'BMTC-Visualisation used these endpoints to drive a Raspberry Pi LED matrix showing live buses moving along a route.'
				]
			}
		]
	},
	{
		slug: 'vim-editor',
		label: 'vim-like-editor',
		name: 'Vim-like Text Editor',
		card: 'A modal terminal text editor in C++, built solo for CS 246E.',
		desc: 'A modal, Vim-style terminal text editor written in C++ with ncurses.',
		when: 'sep – dec 2025',
		status: 'course project',
		tone: 'muted',
		tags: ['c++', 'ncurses', 'oop', 'design patterns'],
		stats: [
			{ v: 'solo', k: 'CS 246E project' },
			{ v: 'MVC', k: '+ Command, Observer' }
		],
		sections: [
			{
				h: 'what it is',
				paras: [
					'A terminal text editor in the style of Vim, written in C++ with ncurses for CS 246E, Waterloo’s enriched object-oriented programming course. The code is coursework, so it isn’t public.'
				],
				bullets: [
					'Modal editing, search, and file I/O.',
					'Undo and redo.',
					'Macros, beyond what the assignment required.'
				]
			},
			{
				h: 'how it is built',
				paras: [
					'Planned in UML first, then structured around SOLID principles with MVC plus the Command and Observer patterns, so each editing action is an object that can be undone and redone.'
				],
				bullets: [
					'Memory managed with RAII and smart pointers.',
					'Checked for leaks and memory errors with Valgrind and AddressSanitizer.'
				]
			}
		]
	},
	{
		slug: 'devport',
		repo: 'devport',
		name: 'DevPort',
		card: 'The site you are currently on!',
		desc: 'My developer portfolio.',
		when: 'nov 2026 – present',
		status: 'live',
		tone: 'live',
		live: 'https://pratyushbalaji.vercel.app/',
		tags: ['sveltekit', 'svelte 5', 'typescript', 'vercel', 'github actions'],
		stats: [{ v: 'static', k: 'rebuilt on every push' }],
		sections: [
			{
				h: 'what it is',
				paras: [
					'The site you’re on. It’s fully static, but every number on it comes from somewhere real, fetched when the site is built.'
				],
				bullets: [
					'Latest commits, line counts and the language mix come from the GitHub API.',
					'The LeetCode map is rebuilt from One-Line-Leets’ solution table and LeetCode’s problem list.',
					'Chennai Metro ridership is read from the tracker’s daily CSV archive; the Trainset Tracker fleet comes from its JSON endpoint.',
					'If any source is unreachable, the build falls back to the last data it fetched successfully, which a daily job commits back to the repo.'
				]
			},
			{
				h: 'details',
				bullets: [
					'The metro map behind the intro is traced from the Trainset Tracker’s Namma Metro route map, with animated trains.',
					'The header path types itself out as you scroll, and each segment is a link.',
					'GitHub Actions type-checks and builds every push; Vercel deploys main.'
				]
			},
			{
				h: 'credits',
				paras: [
					'Design inspired by jasoncameron.dev. Licensed AGPL-3.0.'
				]
			}
		]
	}
];

export const allProjects = [leets, ...featured];
