<script lang="ts">
	import { jobs } from '#lib/data/experience.ts';

	let open = $state(0);

	// `**phrase**` in a bullet is drawn in the accent colour.
	const parts = (s: string) => s.split(/(\*\*[^*]+\*\*)/).map((t) => ({ hi: t.startsWith('**'), t: t.replace(/\*\*/g, '') }));
</script>

<div class="list">
	{#each jobs as j, i (j.org)}
		<div class="job" class:open={open === i}>
			<h3>
				<button onclick={() => (open = open === i ? -1 : i)} aria-expanded={open === i} aria-controls="job-{i}">
					<span>
						<b>{j.role}</b> <span class="accent">@ {j.org}</span>
						<span class="summary">{j.summary}</span>
					</span>
					<span class="when">{j.when}</span>
					<span class="icon" aria-hidden="true">{open === i ? '−' : '+'}</span>
				</button>
			</h3>
			<div id="job-{i}" class="body" hidden={open !== i}>
				<ul>
					{#each j.bullets as b (b)}<li>{#each parts(b) as p, k (k)}{#if p.hi}<span class="accent">{p.t}</span>{:else}{p.t}{/if}{/each}</li>{/each}
				</ul>
				<div class="tags">
					<span class="where">{j.where} ·</span>
					{#each j.tags as t (t)}<span class="tag">{t}</span>{/each}
				</div>
			</div>
		</div>
	{/each}
</div>

<style>
	.list {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.job {
		border: 1px solid var(--border);
		border-radius: 10px;
	}

	.job.open {
		background: var(--surface);
	}

	h3 {
		font-size: inherit;
		font-weight: inherit;
	}

	button {
		width: 100%;
		min-height: 44px;
		padding: 12px 16px;
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto 16px;
		gap: 14px;
		align-items: center;
		text-align: left;
		background: transparent;
		border: 0;
		border-radius: 10px;
		cursor: pointer;
		font-size: 14px;
	}

	.summary {
		display: block;
		font-size: 12px;
		color: var(--muted);
	}

	.when,
	.icon {
		font-size: 12px;
		color: var(--muted);
	}

	.body {
		padding: 0 16px 14px;
		display: flex;
		flex-direction: column;
		gap: 10px;
		font-size: 13px;
	}

	.body[hidden] {
		display: none;
	}

	ul {
		margin: 0;
		padding-left: 18px;
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.tags {
		display: flex;
		gap: 6px;
		flex-wrap: wrap;
		align-items: center;
	}

	.where {
		font-size: 11px;
		color: var(--muted);
	}

	@media (max-width: 560px) {
		button {
			grid-template-columns: minmax(0, 1fr) 16px;
		}

		.when {
			grid-column: 1;
			grid-row: 2;
		}
	}
</style>
