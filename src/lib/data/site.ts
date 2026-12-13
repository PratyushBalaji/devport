export const site = {
	name: 'Pratyush Balaji',
	title: 'Pratyush Balaji',
	description:
		'CS @ UWaterloo. I reverse-engineer transit APIs, track Bengaluru metro trains and write LeetCode in one line of Python.',
	github: 'PratyushBalaji',
	links: {
		github: 'https://github.com/PratyushBalaji',
		linkedin: 'https://www.linkedin.com/in/pratyush-balaji/',
		twitter: 'https://x.com/pratyush_balaji',
		email: 'mailto:balajipratyushca@gmail.com',
		resume: '/PratyushBalaji_Resume.pdf' // empty hides the link
	},
	source: 'https://github.com/PratyushBalaji/devport',
	inspiredBy: { label: 'jasoncameron.dev', href: 'https://jasoncameron.dev' }
};

export const education = [
	{
		label: "uwaterloo bcs honours '29",
		href: 'https://uwaterloo.ca/future-students/programs/computer-science',
		start: '2024-09-01',
		end: '2029-04-30'
	},
	{
		label: "neev academy ibdp '24",
		start: '2022-08-01',
		end: '2024-05-31'
	}
];

export function progress(start: string, end: string, now: number): number {
	const a = new Date(start).getTime();
	const b = new Date(end).getTime();
	return Math.min(100, Math.max(0, ((now - a) / (b - a)) * 100));
}
