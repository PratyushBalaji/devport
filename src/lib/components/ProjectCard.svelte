<script lang="ts">
	import type { Snippet } from 'svelte';
	import { resolve } from '$app/paths';
	import type { Project } from '#lib/data/projects.ts';
	import type { Commit } from '#lib/server/github.ts';
	import GitHubIcon from './GitHubIcon.svelte';
	import CommitStrip from './CommitStrip.svelte';

	let {
		project,
		commit,
		wide = false,
		children
	}: { project: Project; commit?: Commit; wide?: boolean; children?: Snippet } = $props();

	const tone = $derived({ live: 'var(--live)', amber: 'var(--amber)', muted: 'var(--muted)' }[project.tone]);
</script>

<article class="card" class:wide>
	<div class="top">
		<a class="title" href={resolve('/projects/[slug]', { slug: project.slug })}>
			{#if wide}<span class="muted owner">{'PratyushBalaji / '}</span>{/if}<span class="accent">{project.repo?.toLowerCase() ?? project.label ?? project.slug}</span>
			<span class="muted arrow" aria-hidden="true">→</span>
		</a>
		<div class="meta">
			{#if !wide}
				{#if project.live}
					<a class="status live-link" href={project.live} style="color: {tone}; border-color: {tone}" aria-label="{project.name} live site">{project.status} ↗</a>
				{:else}
					<span class="status" style="color: {tone}; border-color: {tone}">{project.status}</span>
				{/if}
			{/if}
			{#if project.repo}<a class="gh" href="https://github.com/PratyushBalaji/{project.repo}" aria-label="{project.name} on GitHub"><GitHubIcon /></a>{/if}
		</div>
	</div>
	<p class="desc" class:muted={wide}>{project.card}</p>
	{@render children?.()}
	{#if commit}
		<CommitStrip sha={commit.sha} msg={commit.msg} date={commit.date} url={commit.url} dot={commit.bot ? 'var(--muted)' : 'var(--live)'} />
	{/if}
</article>

<style>
	.card {
		position: relative;
		padding: 16px 18px;
		display: flex;
		flex-direction: column;
		gap: 10px;
		transition: border-color 0.15s;
	}

	.card:hover {
		border-color: var(--muted);
	}

	.wide {
		padding: 18px 20px;
		gap: 14px;
	}

	.top {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 8px;
	}

	.title {
		font-size: 14px;
		font-weight: 700;
	}

	/* No hover fade: opacity would put the link (and its card-wide click area) on a
	   lower layer than the problem map, so clicks on the map would stop working. */
	.title:hover {
		opacity: 1;
	}

	.wide .title {
		font-size: 15px;
	}

	.owner {
		font-weight: 400;
	}

	.arrow {
		font-size: 12px;
		font-weight: 400;
	}

	/* The whole card opens the project page; inner links sit above this overlay. */
	.title::after {
		content: '';
		position: absolute;
		inset: 0;
		border-radius: 12px;
		/* Above positioned content like the problem map, below the inner links (z-index 1, later in the DOM). */
		z-index: 1;
	}

	.meta {
		display: flex;
		gap: 6px;
		align-items: center;
	}

	.status {
		font-size: 10px;
		padding: 1px 8px;
		border-radius: 99px;
		border: 1px solid;
		white-space: nowrap;
	}

	/* Sits above the whole-card link so it opens the live site instead. */
	.live-link {
		position: relative;
		z-index: 1;
	}

	.live-link:hover {
		opacity: 1;
		background: color-mix(in srgb, currentColor 15%, transparent);
	}

	.gh {
		position: relative;
		z-index: 1;
		width: 32px;
		height: 32px;
		display: grid;
		place-items: center;
		color: var(--muted);
	}

	.desc {
		margin-top: -4px;
		font-size: 13px;
	}
</style>
