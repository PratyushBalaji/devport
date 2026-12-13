<script lang="ts">
	import { onMount } from 'svelte';
	import { site, education, progress } from '#lib/data/site.ts';
	import { leets, featured } from '#lib/data/projects.ts';
	import { nav } from '#lib/nav.svelte.ts';
	import { clock } from '#lib/time.svelte.ts';
	import GitHubIcon from '#lib/components/GitHubIcon.svelte';
	import MetroMap from '#lib/components/MetroMap.svelte';
	import LeetsMap from '#lib/components/LeetsMap.svelte';
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import CommitStrip from '#lib/components/CommitStrip.svelte';
	import StatRow from '#lib/components/StatRow.svelte';
	import Experience from '#lib/components/Experience.svelte';
	import OpenSource from '#lib/components/OpenSource.svelte';
	import RecentCommits from '#lib/components/RecentCommits.svelte';
	import ContribGraph from '#lib/components/ContribGraph.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const gh = $derived(data.github);

	const SEGMENTS = 32;
	const degree = $derived(education.map((e) => ({ ...e, pct: progress(e.start, e.end, clock.now) })));

	const fmt = (n: number) => n.toLocaleString('en');
	const day = (iso: string) =>
		new Date(iso + 'T12:00:00Z').toLocaleDateString('en', { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' }).toLowerCase();

	const fleet = $derived(gh.fleet);
	const fleetTotal = $derived(fleet.inService + fleet.testing + fleet.inTransit + fleet.pending);
	const ridership = $derived(gh.ridership);
	const widgets: Record<string, { caption: string; stats?: { v: string; k: string; c: string }[]; bars?: { pct: number; c: string; label: string }[] }> = $derived({
		'trainset-tracker': {
			caption: `fleet · as of ${day(fleet.asOf)} · via trainset-tracker`,
			stats: [
				{ v: fmt(fleet.inService), k: 'in service', c: 'var(--live)' },
				{ v: fmt(fleet.testing), k: 'testing', c: 'var(--blue)' },
				{ v: fmt(fleet.inTransit), k: 'in transit', c: 'var(--amber)' },
				{ v: fmt(fleet.pending), k: 'pending', c: 'var(--pend)' }
			],
			bars: [
				{ pct: (fleet.inService / fleetTotal) * 100, c: 'var(--live)', label: 'in service' },
				{ pct: (fleet.testing / fleetTotal) * 100, c: 'var(--blue)', label: 'testing' },
				{ pct: (fleet.inTransit / fleetTotal) * 100, c: 'var(--amber)', label: 'in transit' },
				{ pct: (fleet.pending / fleetTotal) * 100, c: 'var(--pend)', label: 'pending' }
			].filter((b) => b.pct > 0)
		},
		'chennai-metro': {
			caption: `riders · ${day(ridership.date)} · via cmrl`,
			stats: [
				{ v: fmt(ridership.total), k: 'total', c: 'var(--r-total)' },
				{ v: fmt(ridership.ncmc), k: 'ncmc', c: 'var(--r-ncmc)' },
				{ v: fmt(ridership.qr), k: 'qr', c: 'var(--r-qr)' },
				{ v: fmt(ridership.other), k: 'other', c: 'var(--r-other)' }
			],
			bars: [
				{ pct: (ridership.ncmc / ridership.total) * 100, c: 'var(--r-ncmc)', label: 'ncmc' },
				{ pct: (ridership.qr / ridership.total) * 100, c: 'var(--r-qr)', label: 'qr' },
				{ pct: (ridership.other / ridership.total) * 100, c: 'var(--r-other)', label: 'other' }
			]
		},
		cryptor: { caption: 'argon2id → xchacha20-poly1305 · 64 KiB chunks' },
		'bmtc-api': { caption: '~18 endpoints · routes · stops · live vehicles' },
		'vim-editor': { caption: 'modal editing · search · undo/redo · macros' }
	});

	// Track which section is on screen for the header path.
	// The current section is the last one whose top has passed 40% of the screen,
	// so the gaps between sections never blank the path.
	onMount(() => {
		const els = ['projects', 'open-source', 'experience', 'activity']
			.map((id) => document.getElementById(id))
			.filter((el): el is HTMLElement => !!el);
		let frame = 0;
		const update = () => {
			frame = 0;
			const line = window.innerHeight * 0.4;
			const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
			const current = atBottom ? els.at(-1) : els.findLast((el) => el.getBoundingClientRect().top <= line);
			nav.section = current?.id ?? '';
		};
		const onScroll = () => (frame ||= requestAnimationFrame(update));
		update();
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll);
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
			nav.section = '';
		};
	});
</script>

<svelte:head>
	<title>{site.title}</title>
</svelte:head>

<main class="wrap">
	<section class="hero">
		<div class="intro">
			<h1>Hi, I'm <span class="accent">Pratyush</span>.</h1>
			<p>
				CS @ <a class="ul accent" href="https://uwaterloo.ca">UWaterloo</a>. I reverse-engineer transit APIs, track Bengaluru's metro trains
				from factory to platform, and write LeetCode in one line of Python.<br /><br />Looking for
				<span class="accent">Summer 2027</span> internships in backend, data, infra, and security.
			</p>
			<div class="links">
				<a href={site.links.github}><GitHubIcon size={14} />github ↗</a>
				<a href={site.links.linkedin}>linkedin ↗</a>
				<a href={site.links.twitter}>twitter ↗</a>
				<a href={site.links.email}>email</a>
				{#if site.links.resume}<a href={site.links.resume} target="_blank" rel="noopener" data-sveltekit-reload>résumé ↗</a>{/if}
			</div>
			<div class="degrees">
				{#each degree as d, i (d.label)}
					<div class="deg">
						{#if d.href}
							<a class="lbl link" href={d.href}>{d.label}</a>
						{:else}
							<span class="lbl">{d.label}</span>
						{/if}
						{#if i === 0}
							<div class="segments bar" role="img" aria-label="{d.pct.toFixed(2)} percent complete">
								{#each Array(SEGMENTS) as _, k (k)}
									<span class:filled={k < Math.round((d.pct / 100) * SEGMENTS)}></span>
								{/each}
							</div>
							<span class="pct">{d.pct.toFixed(2)}%</span>
						{:else}
							<span class="line bar" role="img" aria-label="complete"></span>
							<span class="pct accent">{Math.round(d.pct)}%</span>
						{/if}
					</div>
				{/each}
			</div>
		</div>
		<figure class="map">
			<div class="map-art"><MetroMap /></div>
			<figcaption>Bengaluru, KA</figcaption>
		</figure>
	</section>

	<section id="projects" class="block">
		<div class="title-row">
			<h2 class="section-title"><span class="slash">/</span>projects</h2>
			<a class="muted small icon-link" href="{site.links.github}?tab=repositories"><GitHubIcon size={13} />all repos ↗</a>
		</div>

		<ProjectCard project={leets} wide>
			<LeetsMap leets={gh.leets} />
			{#if gh.leets.latest}
				{@const l = gh.leets.latest}
				<CommitStrip
					sha={l.sha}
					msg={l.msg}
					date={l.date}
					url={l.url}
					problem={{ id: l.id, title: l.title, difficulty: l.difficulty as 'easy' | 'medium' | 'hard' }}
				/>
			{/if}
		</ProjectCard>

		<div class="cards">
			{#each featured as p (p.slug)}
				<ProjectCard project={p} commit={p.repo ? gh.commits[p.repo]?.[0] : undefined}>
					{#if widgets[p.slug]}<StatRow {...widgets[p.slug]} />{/if}
				</ProjectCard>
			{/each}
		</div>

	</section>

	{#if data.oss.length}
		<section id="open-source" class="block">
			<h2 class="section-title"><span class="slash">/</span>open-source</h2>
			<OpenSource repos={data.oss} />
		</section>
	{/if}

	<section id="experience" class="block">
		<h2 class="section-title"><span class="slash">/</span>experience</h2>
		<Experience />
	</section>

	<section id="activity" class="block">
		<h2 class="section-title"><span class="slash">/</span>activity</h2>
		<RecentCommits commits={gh.recent} languages={gh.languages} />
		<ContribGraph {...gh.contrib} />
	</section>
</main>

<style>
	main {
		padding-block: 56px 32px;
		display: flex;
		flex-direction: column;
		gap: 64px;
	}

	.hero {
		display: flex;
		flex-wrap: wrap;
		gap: 28px;
		align-items: center;
	}

	.intro {
		flex: 1 1 400px;
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: 18px;
	}

	h1 {
		font-size: 34px;
		line-height: 1.2;
		letter-spacing: -0.5px;
	}

	.intro p {
		max-width: 620px;
	}

	.ul {
		text-decoration: underline dashed 1px;
		text-underline-offset: 4px;
	}

	.links {
		display: flex;
		gap: 18px;
		flex-wrap: wrap;
		font-size: 13px;
		color: var(--muted);
		align-items: center;
	}

	.links a,
	.icon-link {
		display: inline-flex;
		gap: 6px;
		align-items: center;
	}

	.degrees {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr) auto;
		gap: 4px 14px;
		align-items: center;
		font-size: 12px;
		color: var(--muted);
		max-width: 620px;
	}

	.deg {
		display: contents;
	}

	.lbl.link {
		color: var(--text);
	}

	.segments {
		display: flex;
		gap: 3px;
	}

	.segments span {
		flex: 1;
		height: 8px;
		border-radius: 2px;
		background: var(--tag);
	}

	.segments .filled {
		background: var(--accent);
	}

	.pct:not(.accent) {
		color: var(--text);
	}

	.line {
		height: 2px;
		border-radius: 1px;
		background: var(--accent);
		opacity: 0.7;
	}

	.map {
		flex: 0 0 290px;
		height: 300px;
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.map-art {
		flex: 1;
		min-height: 0;
	}

	figcaption {
		text-align: right;
		font-size: 11px;
		color: var(--muted);
	}

	.block {
		display: flex;
		flex-direction: column;
		gap: 16px;
	}

	.title-row {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
	}

	.small {
		font-size: 12px;
	}

	.cards {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
		gap: 14px;
	}


	@media (max-width: 560px) {
		.degrees {
			display: flex;
			flex-direction: column;
			align-items: stretch;
			gap: 10px;
		}

		.deg {
			display: grid;
			grid-template-columns: minmax(0, 1fr) auto;
			grid-template-areas: 'lbl pct' 'bar bar';
			gap: 4px 10px;
			align-items: center;
		}

		.lbl {
			grid-area: lbl;
		}

		.pct {
			grid-area: pct;
		}

		.bar {
			grid-area: bar;
		}
	}

	@media (max-width: 720px) {
		.map {
			flex-basis: 100%;
			height: 240px;
		}
	}
</style>
