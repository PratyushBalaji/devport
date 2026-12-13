import { getGitHubData, getOss } from '#lib/server/github.ts';
import type { LayoutServerLoad } from './$types';

export const prerender = true;

export const load: LayoutServerLoad = async () => {
	return {
		github: await getGitHubData(),
		oss: await getOss(),
		builtAt: new Date().toISOString()
	};
};
