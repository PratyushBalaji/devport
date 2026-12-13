// In bullets, wrap a few key phrases in **double asterisks** to highlight them in the accent colour. Keep it sparse.
export type Job = {
	role: string;
	org: string;
	when: string;
	where: string;
	summary: string;
	type?: string; // employment type, only where known
	duration: string;
	initials: string; // shown when there's no logo
	logo?: string; // image in static/logos/
	mode?: string; // on-site / hybrid / remote
	url?: string;
	tags: string[];
	bullets: string[];
};

export const jobs: Job[] = [
	{
		role: 'Procurement Coordinator, Major Projects',
		org: 'Green Infrastructure Partners',
		when: 'jan – aug 2026',
		where: 'markham, on',
		type: 'co-op',
		duration: '8 mos',
		initials: 'GIP',
		logo: '/logos/gip.jpg',
		url: 'https://gipi.com/',
		mode: 'on-site',
		summary: 'automation and approval workflows for major infrastructure projects',
		tags: ['python', 'selenium', 'groovy', 'power bi'],
		bullets: [
			'Built **Python/Selenium automation** for a large data migration (Kahua, SharePoint → ASITE): metadata entry, workflow navigation, verification and validation against document-control standards.',
			'Designed and QA-tested **18 multi-stage ASITE workflows** (purchase orders, contract variations, change notices, inspection logs, invoices) with Groovy decision logic, multi-stage approvals and role-based access; deployed all 18 to production and trained staff.',
			'Built Power BI dashboards from Excel/SharePoint data to analyse subcontractor invoices and project spend.'
		]
	},
	{
		role: 'Project Trainee, Data Analytics',
		org: 'Niyo',
		when: 'jul – sep 2025',
		where: 'bengaluru',
		type: 'internship',
		duration: '3 mos',
		initials: 'N',
		logo: '/logos/niyo.jpg',
		url: 'https://goniyo.com/',
		mode: 'on-site',
		summary: 'backend for an internal anti-money-laundering graph platform',
		tags: ['typescript', 'nestjs', 'neo4j', 'docker', 'aws ec2'],
		bullets: [
			'Built **20+ TypeScript/NestJS endpoints** and Cypher queries for a Neo4j-backed risk-analysis platform used in active investigations.',
			'Wrote repository, service and controller layers relating accounts, devices, IPs, geolocation, logins and transactions.',
			'Found and fixed **2 high-severity Cypher-injection vulnerabilities** through white-box testing, using parameterised queries, validation and sanitisation.',
			'Ran local environments in Docker/LocalStack, deployed to AWS EC2, and supported UAT with non-technical risk analysts.'
		]
	},
	{
		role: 'Outreach Assistant',
		org: 'The New India Foundation',
		when: 'sep 2023 – sep 2024',
		where: 'bengaluru',
		duration: '1 yr 1 mo',
		initials: 'NIF',
		logo: '/logos/nif.jpg',
		url: 'https://www.newindiafoundation.org/',
		mode: 'hybrid',
		summary: 'automated intake for a fellowship programme',
		tags: ['python', 'pandas'],
		bullets: [
			'Replaced days of manual intake with a Python/pandas pipeline that downloaded, validated, categorised and organised **400+ fellowship applications and 2,000+ files** for expert review in less than an hour.'
		]
	}
];
