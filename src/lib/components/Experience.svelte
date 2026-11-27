<script lang="ts">
	import { jobs } from '#lib/data/experience.ts';

	// `**phrase**` in a bullet is drawn in the accent colour.
	const parts = (s: string) => s.split(/(\*\*[^*]+\*\*)/).map((t) => ({ hi: t.startsWith('**'), t: t.replace(/\*\*/g, '') }));
</script>

<ol class="card list">
	{#each jobs as j (j.org)}
		<li class="job">
			<div class="logo" aria-hidden="true">
				{#if j.logo}<img src={j.logo} alt="" />{:else}<span>{j.initials}</span>{/if}
			</div>
			<div class="body">
				<div class="head">
					<h3>{j.role}</h3>
					<div class="org">
						{#if j.url}<a class="accent" href={j.url}>{j.org}</a>{:else}<span class="accent">{j.org}</span>{/if}{#if j.type}<span class="muted">{` · ${j.type}`}</span>{/if}
					</div>
					<div class="meta">{j.when} · {j.duration}</div>
					<div class="meta">{j.where}{#if j.mode}{` · ${j.mode}`}{/if}</div>
				</div>
				<ul>
					{#each j.bullets as b (b)}
						<li>{#each parts(b) as p, k (k)}{#if p.hi}<span class="accent">{p.t}</span>{:else}{p.t}{/if}{/each}</li>
					{/each}
				</ul>
				<div class="tags">{#each j.tags as t (t)}<span class="tag">{t}</span>{/each}</div>
			</div>
		</li>
	{/each}
</ol>

<style>
	.list {
		margin: 0;
		padding: 0 20px;
		list-style: none;
	}

	.job {
		display: grid;
		grid-template-columns: 44px minmax(0, 1fr);
		gap: 16px;
		padding: 20px 0;
	}

	.job + .job {
		border-top: 1px solid var(--border);
	}

	.logo {
		width: 44px;
		height: 44px;
		border-radius: 10px;
		background: var(--tag);
		border: 1px solid var(--border);
		display: grid;
		place-items: center;
		overflow: hidden;
	}

	.logo img {
		width: 100%;
		height: 100%;
		object-fit: contain;
		background: #fff;
	}

	.logo span {
		font-size: 12px;
		font-weight: 700;
		color: var(--accent);
		letter-spacing: -0.5px;
	}

	.body {
		display: flex;
		flex-direction: column;
		gap: 10px;
		min-width: 0;
	}

	.head {
		display: flex;
		flex-direction: column;
		gap: 1px;
	}

	h3 {
		font-size: 15px;
	}

	.org {
		font-size: 13px;
	}

	.meta {
		font-size: 12px;
		color: var(--muted);
	}

	ul {
		margin: 0;
		padding-left: 18px;
		list-style: disc;
		display: flex;
		flex-direction: column;
		gap: 6px;
		font-size: 13px;
	}

	.tags {
		display: flex;
		gap: 6px;
		flex-wrap: wrap;
	}

	@media (max-width: 560px) {
		.list {
			padding: 0 14px;
		}

		.job {
			grid-template-columns: 36px minmax(0, 1fr);
			gap: 12px;
		}

		.logo {
			width: 36px;
			height: 36px;
		}
	}
</style>
