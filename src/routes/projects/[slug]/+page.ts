import { error } from '@sveltejs/kit';
import { allProjects } from '#lib/data/projects.ts';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => allProjects.map((p) => ({ slug: p.slug }));

export const load: PageLoad = ({ params }) => {
	const project = allProjects.find((p) => p.slug === params.slug);
	if (!project) error(404, 'No such project');
	return { project };
};
