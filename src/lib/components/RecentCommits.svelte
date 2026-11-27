<script lang="ts">
	import type { Commit, Lang } from '#lib/server/github.ts';
	import { site } from '#lib/data/site.ts';
	import GitHubIcon from './GitHubIcon.svelte';
	import ProblemTag from './ProblemTag.svelte';

	let { commits, languages }: { commits: Commit[]; languages: Lang[] } = $props();

	let active = $state(0);
	const current = $derived(languages[active] ?? languages[0]);
</script>

<div class="card widget">
	<div class="head">
		<span class="title">
			<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round"
				><circle cx="12" cy="12" r="3.5" /><path d="M2 12h6.5M15.5 12H22" /></svg
			>recent commits
		</span>
		<span class="muted small">[latest 3]</span>
	</div>

	<ul>
		{#each commits as c (c.sha)}
			<li>
				<a href={c.url}>
					<span class="accent">{c.repo.toLowerCase()}</span>
					<span class="muted">{c.sha}</span>
					<span class="msg">{c.msg}{#if c.problem}{' '}<ProblemTag problem={c.problem} />{/if}</span>
					{#if c.add !== undefined}
						<span class="diff"><span class="add">+{c.add}</span><span class="muted">{' / '}</span><span class="del">-{c.del}</span></span>
					{/if}
				</a>
			</li>
		{/each}
	</ul>

	<div class="foot">
		<a class="muted gh" href={site.links.github}><GitHubIcon size={13} />view on github ↗</a>
		<div class="langs">
			<div class="bar" role="img" aria-label="Languages across featured repos: {languages.map((l) => `${l.name} ${l.pct}%`).join(', ')}">
				{#each languages as l, i (l.name)}
					<span
						role="presentation"
						title="{l.name} {l.pct}%"
						onmouseenter={() => (active = i)}
						style="width: {l.pct}%; background: var(--lang-{l.key}); opacity: {i === active ? 1 : 0.75}"
					></span>
				{/each}
			</div>
			{#if current}
				<span class="small muted label"><span style="color: var(--lang-{current.key})">●</span> {current.name} {current.pct}%</span>
			{/if}
		</div>
	</div>
</div>

<style>
	.widget {
		padding: 16px 18px;
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	.head {
		display: flex;
		justify-content: space-between;
		align-items: center;
		font-size: 13px;
	}

	.title {
		display: inline-flex;
		gap: 8px;
		align-items: center;
		font-weight: 700;
	}

	.small {
		font-size: 11px;
	}

	ul {
		margin: 0;
		padding: 0;
		list-style: none;
		display: flex;
		flex-direction: column;
		gap: 6px;
		font-size: 12px;
	}

	li a {
		display: grid;
		grid-template-columns: auto auto minmax(0, 1fr) auto;
		gap: 10px;
		align-items: baseline;
		white-space: nowrap;
	}

	.msg {
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.add {
		color: var(--add);
	}

	.del {
		color: var(--del);
	}

	.foot {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr);
		gap: 14px;
		align-items: center;
		font-size: 12px;
		padding-top: 4px;
	}

	.gh {
		display: inline-flex;
		gap: 6px;
		align-items: center;
	}

	.langs {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.bar {
		display: flex;
		height: 8px;
		border-radius: 4px;
		overflow: hidden;
		gap: 2px;
	}

	.bar span {
		transition: opacity 0.15s;
	}

	.label {
		text-align: right;
	}
</style>
