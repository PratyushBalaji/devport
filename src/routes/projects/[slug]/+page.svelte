<script lang="ts">
	import { resolve } from '$app/paths';
	import { site } from '#lib/data/site.ts';
	import { ago, clock } from '#lib/time.svelte.ts';
	import GitHubIcon from '#lib/components/GitHubIcon.svelte';
	import LeetsMap from '#lib/components/LeetsMap.svelte';
	import CommitStrip from '#lib/components/CommitStrip.svelte';
	import ProblemTag from '#lib/components/ProblemTag.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const p = $derived(data.project);
	const all = $derived(p.repo ? (data.github.commits[p.repo] ?? []) : []);
	const human = $derived(all.filter((c) => !c.bot));
	const commits = $derived((human.length ? human : all).slice(0, 3));
	const repoUrl = $derived(p.repo ? `https://github.com/${site.github}/${p.repo}` : '');
	const isLeets = $derived(p.slug === 'one-line-leets');

	// `inline code` in write-ups
	const parts = (s: string) => s.split(/(`[^`]+`)/).map((t) => ({ code: t.startsWith('`'), t: t.replace(/`/g, '') }));
</script>

<svelte:head>
	<title>{p.name} · {site.title}</title>
	<meta name="description" content={p.desc} />
</svelte:head>

<main class="wrap">
	<a class="back muted" href="{resolve('/')}#projects">← cd ..</a>

	<div class="frame">
		<div class="card preview">
			<div class="top">
				{#if p.repo}
					<span><span class="muted">{`${site.github} / `}</span><b class="accent">{p.repo.toLowerCase()}</b></span>
					<a class="gh" href={repoUrl} aria-label="{p.name} on GitHub"><GitHubIcon size={18} /></a>
				{:else}
					<span><b class="accent">{p.label ?? p.slug}</b> <span class="muted">{'· no public repo'}</span></span>
				{/if}
			</div>
			<p>{p.desc}</p>
			{#if p.stats.length}
				<div class="stats">
					{#each p.stats as s (s.k)}<span><b>{s.v}</b> {s.k}</span>{/each}
				</div>
			{/if}
			{#if isLeets}<LeetsMap leets={data.github.leets} />{/if}
			{#if commits[0]}
				<CommitStrip sha={commits[0].sha} msg={commits[0].msg} date={commits[0].date} url={commits[0].url} problem={commits[0].problem} />
			{/if}
		</div>
	</div>

	<header class="heading">
		<h1 class="accent">{p.name}</h1>
		<div class="muted small">{p.when} · {p.status}</div>
		<div class="tags">{#each p.tags as t (t)}<span class="tag">{t}</span>{/each}</div>
	</header>

	{#each p.sections as s (s.h)}
		<section>
			<h2><span class="accent">&gt;</span> {s.h}</h2>
			{#each s.paras ?? [] as para (para)}
				<p>
					{#each parts(para) as part, i (i)}{#if part.code}<code>{part.t}</code>{:else}{part.t}{/if}{/each}
				</p>
			{/each}
			{#if s.bullets?.length}
				<ul>{#each s.bullets as b (b)}<li>{b}</li>{/each}</ul>
			{/if}
		</section>
	{/each}

	<section class="commits">
		{#if commits.length}<div class="muted">recent commits</div>{/if}
		{#each commits as c (c.sha)}
			<a class="row" href={c.url}>
				<span class="accent">{c.sha}</span><span class="msg">{c.msg}{#if c.problem}{' '}<ProblemTag problem={c.problem} />{/if}</span><span class="muted when">{ago(c.date, clock.now)}</span>
			</a>
		{/each}
		<div class="links">
			{#if repoUrl}<a class="accent" href={repoUrl}><GitHubIcon size={14} />view on github ↗</a>{/if}
			{#if p.live}<a style="color: var(--live)" href={p.live}>● live site ↗</a>{/if}
		</div>
	</section>
</main>

<style>
	main {
		padding-block: 32px;
		display: flex;
		flex-direction: column;
		gap: 24px;
	}

	.back {
		font-size: 13px;
		min-height: 44px;
		display: inline-flex;
		align-items: center;
		align-self: flex-start;
	}

	.frame {
		border-radius: 14px;
		background: var(--frame);
		padding: 28px;
	}

	.preview {
		padding: 18px 20px;
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	.top {
		display: flex;
		justify-content: space-between;
		align-items: center;
		font-size: 15px;
	}

	.gh {
		width: 32px;
		height: 32px;
		display: grid;
		place-items: center;
	}

	.stats {
		display: flex;
		gap: 22px;
		flex-wrap: wrap;
		font-size: 12px;
		color: var(--muted);
	}

	.stats b {
		color: var(--text);
	}

	.heading {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	h1 {
		font-size: 32px;
		line-height: 1.2;
	}

	.small {
		font-size: 12px;
	}

	.tags {
		display: flex;
		gap: 6px;
		flex-wrap: wrap;
	}

	section {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	h2 {
		font-size: 16px;
	}

	ul {
		margin: 0;
		padding-left: 20px;
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	code {
		background: var(--code);
		padding: 1px 5px;
		border-radius: 4px;
		font-size: 0.92em;
	}

	.commits {
		font-size: 12px;
		border-top: 1px solid var(--border);
		padding-top: 18px;
	}

	.row {
		display: grid;
		grid-template-columns: 70px minmax(0, 1fr) 70px;
		gap: 12px;
	}

	.msg {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.when {
		text-align: right;
	}

	.links {
		display: flex;
		gap: 18px;
		margin-top: 8px;
		font-size: 13px;
	}

	.links a {
		display: inline-flex;
		gap: 6px;
		align-items: center;
	}

	@media (max-width: 560px) {
		.frame {
			padding: 12px;
		}
	}
</style>
