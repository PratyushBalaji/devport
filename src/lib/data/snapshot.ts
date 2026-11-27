// Fallback data captured on 2026-11-26, used when the build can't reach GitHub
// (offline, rate-limited, or no token for the contribution calendar).
import type { GitHubData } from '#lib/server/github.ts';

const c = (repo: string, sha: string, msg: string, date: string, add?: number, del?: number) => ({
	repo,
	sha,
	msg,
	date,
	url: `https://github.com/PratyushBalaji/${repo}/commit/${sha}`,
	add,
	del
});

export const snapshot: GitHubData = {
	live: false,
	ridership: { date: '2026-11-25', total: 383129, ncmc: 209865, qr: 166994, other: 6270 },
	fleet: { asOf: '2026-11-27', inService: 80, testing: 15, inTransit: 0, pending: 64 },
	commits: {
		'One-Line-Leets': [
			c('One-Line-Leets', '94a92f6', 'soln: 2857', '2026-11-19T12:00:00Z'),
			c('One-Line-Leets', '7a6691d', 'soln: 3407', '2026-11-19T11:00:00Z'),
			c('One-Line-Leets', 'ba71fc8', 'soln: 0883', '2026-11-19T10:00:00Z')
		],
		'trainset-tracker': [
			c('trainset-tracker', '7adbb72', 'fix: carousel behavior inconsistencies', '2026-11-25T14:28:48Z'),
			c('trainset-tracker', '5547664', 'fix: size the route map to the map on phones instead of a fixed height', '2026-11-25T12:49:22Z'),
			c('trainset-tracker', '97e09bb', 'fix: stop the route map vibrating at some widths', '2026-11-25T12:49:22Z')
		],
		'chennai-metro-ridership-tracker': [
			c('chennai-metro-ridership-tracker', 'd1e6bb1', 'chore(data): update daily data', '2026-11-26T22:15:41Z'),
			c('chennai-metro-ridership-tracker', 'a0bdd79', 'chore(data): update phpdt', '2026-11-26T12:00:00Z'),
			c('chennai-metro-ridership-tracker', '629f190', 'chore(data): retry ridership', '2026-11-26T11:00:00Z')
		],
		cryptor: [
			c('cryptor', 'ebcd541', 'feat: add terminal progress with speed and eta', '2026-10-25T12:00:00Z'),
			c('cryptor', '9a0419b', 'feat: streamline console warnings and confirmations', '2026-10-11T12:00:00Z'),
			c('cryptor', '222a691', 'ci: run integration tests', '2026-10-10T12:00:00Z')
		],
		'BMTC-API': [
			c('BMTC-API', 'f3506fd', 'license', '2026-02-12T12:00:00Z'),
			c('BMTC-API', '1d5e0a2', 'docs: add visualisation repo link to readme', '2026-02-04T12:00:00Z'),
			c('BMTC-API', 'c0be641', 'updated documentation completion status in toc', '2025-06-11T12:00:00Z')
		]
	},
	recent: [
		c('trainset-tracker', '7adbb72', 'fix: carousel behavior inconsistencies', '2026-11-25T14:28:48Z', 9, 14),
		c('trainset-tracker', '5547664', 'fix: size the route map to the map on phones instead of a fixed height', '2026-11-25T12:49:22Z', 4, 3),
		c('trainset-tracker', '97e09bb', 'fix: stop the route map vibrating at some widths', '2026-11-25T12:49:22Z', 6, 2)
	],
	languages: [
		{ name: 'python', key: 'python', pct: 45.5 },
		{ name: 'svelte', key: 'svelte', pct: 23.6 },
		{ name: 'typescript', key: 'ts', pct: 18 },
		{ name: 'javascript', key: 'js', pct: 6.6 },
		{ name: 'c++', key: 'cpp', pct: 3.1 },
		{ name: 'other', key: 'other', pct: 3.2 }
	],
	contrib: {
		total: 620,
		start: '2025-11-23', // GitHub calendars start on a Sunday
		levels:
			'10000200031111000000000000000000000000000000000000000000011002240112030210300001220000000004220200000000001000000200100010400001000000010001000000000000000010000000000000000000000000000000000000000000000000000020000000000000000000000000000000000000000000000002000000004424100411410100000000000000000030000000000000041310131441410431013410230000000144421201000434104442'
				.split('')
				.map(Number)
	},
	leets: {
		total: 4082,
		explained: 13,
		byDifficulty: { easy: [158, 971], medium: [78, 2128], hard: [5, 983] },
		solved:
			'1e,67e,91m,94e,100e,104e,108e,136e,144e,145e,169e,172m,190e,191e,198m,213m,217e,229m,231e,268e,319m,338e,372m,389e,397m,412e,434e,448e,453m,462m,476e,477m,495e,521e,532m,537m,551e,554m,575e,639h,648m,680e,693e,775m,821e,866m,883e,922e,941e,961e,973m,977e,989e,1008m,1009e,1010m,1018e,1025e,1072m,1128e,1221e,1227m,1238m,1253m,1266e,1276m,1281e,1295e,1304e,1317e,1331e,1365e,1374e,1409m,1423m,1424m,1441m,1442m,1460e,1486e,1512e,1551m,1561m,1566e,1572e,1630m,1649h,1657m,1663m,1679m,1688e,1704e,1710e,1752e,1763e,1790e,1791e,1805e,1807m,1812e,1813m,1814m,1817m,1822e,1833m,1835h,1848e,1876e,1877m,1899m,1922m,1946m,1952e,1980m,2000e,2006e,2022e,2032e,2038m,2057e,2089e,2108e,2114e,2154e,2161m,2185e,2206e,2210e,2225m,2239e,2240m,2248e,2255e,2259e,2284m,2285m,2295m,2331e,2342m,2357e,2367e,2389e,2418e,2423e,2441e,2455e,2491m,2527m,2535e,2544e,2546m,2549e,2553e,2559m,2570e,2574e,2579m,2582e,2586e,2595e,2598m,2610m,2639e,2651e,2652e,2656e,2678e,2708m,2710e,2716e,2732h,2784e,2788e,2798e,2810e,2828e,2833e,2857m,2864e,2870m,2917e,2932e,2980e,3014e,3019e,3024e,3028e,3042e,3069e,3079e,3083e,3099e,3110e,3136e,3151e,3168e,3181h,3190e,3216e,3223m,3226e,3227m,3289e,3304e,3335m,3340e,3375e,3392e,3407e,3438e,3442e,3516e,3536e,3550e,3572m,3622e,3644m,3678e,3683e,3684e,3688e,3689m,3692e,3702m,3718e,3723m,3726e,3727m,3732m,3794e,3839m,3866e,3870e,3903e,3904m,3912e,3913m,3954e,3961m,3963e,4000e'
				.split(',')
				.map((s) => ({ id: parseInt(s, 10), d: s.slice(-1) as 'e' | 'm' | 'h' })),
		latest: {
			id: 2857,
			title: 'Count Pairs of Points With Distance k',
			difficulty: 'medium',
			sha: '94a92f6',
			msg: 'soln: 2857',
			date: '2026-11-19T12:00:00Z',
			url: 'https://github.com/PratyushBalaji/One-Line-Leets/commit/94a92f6'
		}
	}
};
