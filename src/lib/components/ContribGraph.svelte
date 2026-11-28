<script lang="ts">
	import { site } from '#lib/data/site.ts';

	// `start` is the first day of GitHub's calendar, which is always a Sunday.
	let { total, start, levels }: { total: number; start: string; levels: number[] } = $props();

	const DAY = 86_400_000;
	const opacity = [1, 0.35, 0.6, 0.8, 1];

	const days = $derived(
		levels.map((level, i) => ({ level, date: new Date(new Date(start + 'T00:00:00Z').getTime() + i * DAY) }))
	);
	const allWeeks = $derived(Math.ceil(days.length / 7));

	// Show only the latest weeks that fit, so narrow screens drop the oldest months instead of scrolling.
	// Before the width is known (prerendered HTML), show everything and clip.
	const MIN_COL = 14; // 11px square + 3px gap
	let width = $state(0);
	const weeks = $derived(width ? Math.max(1, Math.min(allWeeks, Math.floor((width + 3) / MIN_COL))) : allWeeks);
	const shown = $derived(days.slice((allWeeks - weeks) * 7));

	// Label a column when its first day is the first Sunday of a new month.
	const months = $derived(
		Array.from({ length: weeks }, (_, w) => {
			const d = shown[w * 7]?.date;
			if (!d || d.getUTCDate() > 7 || (w === 0 && d.getUTCDate() !== 1 && weeks > 1)) return '';
			return d.toLocaleString('en', { month: 'short', timeZone: 'UTC' }).toLowerCase();
		})
	);

	const fmt = (d: Date) => d.toISOString().slice(0, 10);
</script>

<div class="contrib">
	<div class="clip" bind:clientWidth={width}>
		<div class="cal" style="--weeks: {weeks}">
			<div class="months" aria-hidden="true">
				{#each months as m, i (i)}<span>{m}</span>{/each}
			</div>
			<div class="grid" role="img" aria-label="GitHub contributions over the last year: {total} in total">
				{#each shown as d, i (i)}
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

	/* Until hydration knows the width, any overflow is cut from the oldest (left) side. */
	.clip {
		overflow: hidden;
		display: flex;
		justify-content: flex-end;
	}

	.cal {
		flex: 1 0 0;
	}

	/* One column per week, stretched to the full width. */
	.cal {
		min-width: calc(var(--weeks) * 11px);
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
