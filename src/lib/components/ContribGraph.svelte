<script lang="ts">
	import { site } from '#lib/data/site.ts';

	// `start` is the first day of GitHub's calendar, which is always a Sunday.
	let { total, start, levels }: { total: number; start: string; levels: number[] } = $props();

	const DAY = 86_400_000;
	const opacity = [1, 0.35, 0.6, 0.8, 1];

	const days = $derived(
		levels.map((level, i) => ({ level, date: new Date(new Date(start + 'T00:00:00Z').getTime() + i * DAY) }))
	);
	const weeks = $derived(Math.ceil(days.length / 7));

	// Label a column when its first day is the first Sunday of a new month.
	const months = $derived(
		Array.from({ length: weeks }, (_, w) => {
			const d = days[w * 7]?.date;
			if (!d || d.getUTCDate() > 7 || (w === 0 && d.getUTCDate() !== 1 && weeks > 1)) return '';
			return d.toLocaleString('en', { month: 'short', timeZone: 'UTC' }).toLowerCase();
		})
	);

	const fmt = (d: Date) => d.toISOString().slice(0, 10);
</script>

<div class="contrib">
	<div class="scroll">
		<div class="cal" style="--weeks: {weeks}">
			<div class="months" aria-hidden="true">
				{#each months as m, i (i)}<span>{m}</span>{/each}
			</div>
			<div class="grid" role="img" aria-label="GitHub contributions over the last year: {total} in total">
				{#each days as d, i (i)}
					<span class:on={d.level > 0} style="opacity: {opacity[d.level]}" title={fmt(d.date)}></span>
				{/each}
			</div>
		</div>
	</div>
	<div class="foot">
		<span><b>{total}</b> contributions in the last year · <a class="accent" href={site.links.github}>@{site.github}</a></span>
		<span class="legend" aria-hidden="true">
			less<i></i><i class="on" style="opacity: .35"></i><i class="on" style="opacity: .6"></i><i class="on" style="opacity: .8"></i><i class="on"></i>more
		</span>
	</div>
</div>

<style>
	.contrib {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.scroll {
		overflow-x: auto;
	}

	/* One column per week, stretched to the full width; phones scroll instead of shrinking. */
	.cal {
		min-width: calc(var(--weeks) * 12px);
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.months,
	.grid {
		display: grid;
		grid-template-columns: repeat(var(--weeks), minmax(0, 1fr));
		gap: 3px;
	}

	.grid {
		grid-template-rows: repeat(7, auto);
		grid-auto-flow: column;
	}

	.months span {
		font-size: 11px;
		color: var(--muted);
		white-space: nowrap;
		overflow: visible;
	}

	.grid span {
		aspect-ratio: 1;
		border-radius: 2px;
		background: var(--empty);
	}

	.on {
		background: var(--accent) !important;
	}

	.foot {
		display: flex;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 8px;
		font-size: 11px;
		color: var(--muted);
	}

	.foot b {
		color: var(--text);
	}

	.legend {
		display: flex;
		align-items: center;
		gap: 3px;
	}

	.legend i {
		width: 10px;
		height: 10px;
		border-radius: 2px;
		background: var(--empty);
	}
</style>
