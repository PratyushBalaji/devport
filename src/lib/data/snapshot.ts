// Fallback data, used when the build can't reach a source (offline, rate-limited, or no
// token for the contribution calendar). snapshot.json is rewritten by the daily workflow
// after every build, so it holds the last data that was fetched successfully.
import type { GitHubData } from '#lib/server/github.ts';
import data from './snapshot.json';

export const snapshot: GitHubData = { ...(data as unknown as Omit<GitHubData, 'live'>), live: false };
