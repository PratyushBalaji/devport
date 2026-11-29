import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	GITHUB_TOKEN: {
		description:
			'Optional read-only GitHub token used at build time. Avoids rate limits and enables the contribution calendar.',
		schema: (value) => value || undefined
	},
	WRITE_SNAPSHOT: {
		description: 'Set by the daily workflow: write the fetched data to src/lib/data/snapshot.json during the build.',
		schema: (value) => !!value
	}
});
