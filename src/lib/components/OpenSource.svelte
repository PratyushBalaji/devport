<script lang="ts">
	import type { OssItem, OssRepo } from '#lib/data/opensource.ts';

	let { repos }: { repos: OssRepo[] } = $props();

	const stars = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(1)}k` : `${n}`);
	const month = (iso: string) =>
		new Date(iso + 'T12:00:00Z').toLocaleDateString('en', { month: 'short', year: 'numeric', timeZone: 'UTC' }).toLowerCase();

	// GitHub-style diffstat: 5 blocks, fewer coloured ones for tiny changes.
	function blocks(add: number, del: number) {
		const total = add + del;
		const n = Math.min(5, total);
		const g = total ? Math.round((add / total) * n) : 0;
		return [...Array(g).fill('add'), ...Array(n - g).fill('del'), ...Array(5 - n).fill('none')];
	}

	const label = (it: OssItem) =>
		it.kind === 'comment'
			? 'commented'
			: it.kind === 'issue'
				? `issue · ${it.state}`
				: it.state === 'merged' && it.date
					? month(it.date)
					: it.state;
</script>

<div class="list">
	{#each repos as r (r.repo)}
		<div class="card repo">
			<div class="top">
				<a class="accent" href="https://github.com/{r.repo}">{r.repo}</a>
				<span class="muted meta">★ {stars(r.stars)} · {r.lang.toLowerCase()}</span>
			</div>
			<p class="muted desc">{r.desc}</p>
			{#if r.advisory}
				{@const a = r.advisory}
				<a class="advisory" href={a.url}>
					<svg class="icon shield {a.severity}" viewBox="0 0 16 16" role="img" aria-label="security advisory">
						<path d="M8 1.6l5.2 2v4c0 3.2-2.2 5.6-5.2 6.8C5 13.2 2.8 10.8 2.8 7.6v-4z" /><path d="M8 5v3.6M8 10.8v.1" />
					</svg>
					<span class="text">
						<span class="title"><span class="muted">{a.ghsa}</span>{' '}{a.summary}</span>
						<span class="chips">
							<span class="chip sev {a.severity}">{a.severity} · {a.cvss}</span>
							<span class="chip" title={a.cve ?? 'CVE requested, waiting on GitHub'}>{a.cve ?? 'CVE pending'}</span>
							<span class="chip" title={a.cwe.name}>{a.cwe.id}</span>
							<span class="chip credit">{a.credit}</span>
						</span>
					</span>
					<span class="muted side">{month(a.published)}</span>
				</a>
			{/if}
			{#each r.items as it (it.url)}
				<a class="item" href={it.url}>
					<svg class="icon {it.kind} {it.state}" viewBox="0 0 16 16" aria-label="{it.kind} {it.state}" role="img">
						{#if it.kind === 'issue' && it.state === 'open'}
							<circle cx="8" cy="8" r="6.25" /><circle cx="8" cy="8" r="1.4" class="dot" />
						{:else if it.kind === 'issue'}
							<circle cx="8" cy="8" r="6.25" /><path d="M5.3 8.2l1.9 1.9 3.6-3.8" />
						{:else if it.kind === 'pr' && it.state === 'merged'}
							<circle cx="4.5" cy="3.5" r="1.6" /><circle cx="4.5" cy="12.5" r="1.6" /><circle cx="11.5" cy="9" r="1.6" />
							<path d="M4.5 5.1v5.8M4.5 5.6c0 2.6 2.2 3.4 5.4 3.4" />
						{:else if it.kind === 'pr'}
							<circle cx="4.5" cy="3.5" r="1.6" /><circle cx="4.5" cy="12.5" r="1.6" /><circle cx="11.5" cy="12.5" r="1.6" />
							<path d="M4.5 5.1v5.8M11.5 10.9V6.5c0-1.2-.8-2-2-2H7.5M8.8 3.2L7.4 4.5l1.4 1.3" />
						{:else if it.kind === 'commit'}
							<circle cx="8" cy="8" r="2.6" /><path d="M1.5 8h3.9M10.6 8h3.9" />
						{:else}
							<path d="M2.5 3.5h11v7h-6l-3 2.5v-2.5h-2z" />
						{/if}
					</svg>
					<span class="text">
						<span class="title"><span class="muted">{it.kind === 'commit' ? it.number : `#${it.number}`}</span>{' '}{it.title}</span>
						{#if it.note}<span class="muted note">{it.note}</span>{/if}
					</span>
					<span class="muted side">
						{#if (it.kind === 'pr' || it.kind === 'commit') && it.add !== undefined}
							<span class="add">+{it.add}</span><span class="del">−{it.del}</span>
							<span class="bar" aria-hidden="true">{#each blocks(it.add, it.del ?? 0) as b, i (i)}<i class={b}></i>{/each}</span>
						{/if}
						{label(it)}
					</span>
				</a>
			{/each}
		</div>
	{/each}
</div>

<style>
	.list {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.repo {
		padding: 12px 16px;
		font-size: 13px;
	}

	.top {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 10px;
	}

	.meta,
	.side {
		font-size: 12px;
		white-space: nowrap;
	}

	.desc {
		font-size: 12px;
		margin: 3px 0 8px;
	}

	.item {
		display: grid;
		grid-template-columns: 16px minmax(0, 1fr) auto;
		gap: 10px;
		align-items: center;
		padding: 6px 0;
		border-top: 1px dashed var(--border);
		color: var(--text);
	}

	.item:hover {
		opacity: 1;
	}

	.item:hover .title {
		text-decoration: underline;
		text-underline-offset: 3px;
	}

	.text {
		display: flex;
		flex-direction: column;
		min-width: 0;
	}

	.title,
	.note {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.note {
		font-size: 12px;
	}

	.side {
		display: inline-flex;
		gap: 8px;
		align-items: center;
	}

	.add {
		color: var(--add);
	}

	.del {
		color: var(--del);
	}

	.bar {
		display: inline-flex;
		gap: 2px;
	}

	.bar i {
		width: 7px;
		height: 7px;
		border-radius: 1px;
		background: var(--empty);
	}

	.bar .add {
		background: var(--add);
	}

	.bar .del {
		background: var(--del);
	}

	.icon {
		width: 15px;
		height: 15px;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.4;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.icon .dot {
		fill: currentColor;
		stroke: none;
	}

	.icon.open {
		color: var(--live);
	}

	.icon.merged {
		color: var(--merged);
	}

	.icon.issue.closed {
		color: var(--merged);
	}

	.icon.pr.closed {
		color: var(--del);
	}

	.icon.comment,
	.icon.commit {
		color: var(--muted);
	}

	.icon.commit.merged {
		color: var(--merged);
	}

	.advisory {
		display: grid;
		grid-template-columns: 16px minmax(0, 1fr) auto;
		gap: 10px;
		align-items: start;
		padding: 8px 0;
		border-top: 1px dashed var(--border);
		color: var(--text);
	}

	.advisory:hover {
		opacity: 1;
	}

	.advisory:hover .title {
		text-decoration: underline;
		text-underline-offset: 3px;
	}

	.advisory .title {
		white-space: normal;
	}

	.advisory .icon,
	.advisory .side {
		margin-top: 2px;
	}

	.shield {
		color: var(--amber);
	}

	.shield.high,
	.shield.critical {
		color: var(--del);
	}

	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
		margin-top: 6px;
	}

	.chip {
		font-size: 11px;
		padding: 1px 7px;
		border-radius: 999px;
		background: var(--tag);
		color: var(--muted);
		white-space: nowrap;
	}

	.chip.sev {
		color: var(--amber);
	}

	.chip.sev.high,
	.chip.sev.critical {
		color: var(--del);
	}

	.chip.credit {
		color: var(--accent);
	}

	@media (max-width: 560px) {
		.item {
			grid-template-columns: 16px minmax(0, 1fr);
		}

		.side {
			grid-column: 2;
		}
	}
</style>
