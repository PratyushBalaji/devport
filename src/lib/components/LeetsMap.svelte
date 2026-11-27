<script lang="ts">
	import type { Leets } from '#lib/server/github.ts';

	let { leets }: { leets: Leets } = $props();

	const COLS = 130;
	const PITCH = 5; // px per square, 4px square + 1px gap

	const rows = $derived(Math.ceil(leets.total / COLS));
	const tail = $derived(leets.total % COLS); // squares in the last, partial row
	const color = { e: 'var(--easy)', m: 'var(--med)', h: 'var(--hard)' };

	const diffs = $derived([
		{ label: 'easy', v: leets.byDifficulty.easy, c: 'var(--easy)' },
		{ label: 'medium', v: leets.byDifficulty.medium, c: 'var(--med)' },
		{ label: 'hard', v: leets.byDifficulty.hard, c: 'var(--hard)' }
	]);
</script>

<div class="leets">
	<div class="head">
		<div>
			<div class="big">{leets.solved.length}<span class="muted">{` / ${leets.total.toLocaleString('en')}`}</span></div>
			<div class="sub">one-liners · {leets.explained} explained</div>
		</div>
		<div class="diffs">
			{#each diffs as d (d.label)}
				<div class="diff">
					<div class="row"><span style="color: {d.c}">{d.label}</span><span class="muted">{d.v[0]}/{d.v[1]}</span></div>
					<div class="track"><div style="width: {(d.v[0] / d.v[1]) * 100}%; background: {d.c}"></div></div>
				</div>
			{/each}
		</div>
	</div>
	<div class="scroll">
		<div
			class="grid"
			role="img"
			aria-label="Map of all {leets.total} LeetCode problems by number; the {leets.solved.length} with a one-line solution are lit by difficulty"
			style="aspect-ratio: {COLS} / {rows}; min-width: {COLS * PITCH}px; background-size: calc(100% / {COLS}) calc(100% / {rows})"
		>
			{#each leets.solved as s (s.id)}
				<span
					title="#{s.id}"
					style="left: {(((s.id - 1) % COLS) / COLS) * 100}%; top: {(Math.floor((s.id - 1) / COLS) / rows) * 100}%; width: {80 / COLS}%; height: {80 / rows}%; background: {color[s.d]}"
				></span>
			{/each}
			{#if tail}
				<i style="left: {(tail / COLS) * 100}%; top: {((rows - 1) / rows) * 100}%; width: {((COLS - tail) / COLS) * 100}%; height: {100 / rows}%"></i>
			{/if}
		</div>
	</div>
</div>

<style>
	.leets {
		display: flex;
		flex-direction: column;
		gap: 14px;
	}

	.head {
		display: flex;
		gap: 28px;
		align-items: center;
		flex-wrap: wrap;
	}

	.big {
		font-size: 28px;
		font-weight: 700;
		line-height: 1.1;
	}

	.big .muted {
		font-size: 13px;
		font-weight: 400;
	}

	.sub {
		font-size: 11px;
		color: var(--muted);
	}

	.diffs {
		flex: 1;
		min-width: 260px;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 14px;
	}

	.diff {
		display: flex;
		flex-direction: column;
		gap: 5px;
		font-size: 11px;
	}

	.row {
		display: flex;
		justify-content: space-between;
	}

	.track {
		height: 4px;
		border-radius: 2px;
		background: var(--empty);
		overflow: hidden;
	}

	.track div {
		height: 4px;
	}

	.scroll {
		overflow-x: auto;
	}

	/* Empty squares are a background pattern; only solved problems are real elements.
	   Everything is in percentages so the map stretches to the card's width. */
	.grid {
		position: relative;
		width: 100%;
		background-color: var(--empty);
		background-image:
			linear-gradient(to right, transparent 80%, var(--surface) 80%),
			linear-gradient(to bottom, transparent 80%, var(--surface) 80%);
	}

	.grid span {
		position: absolute;
		border-radius: 1px;
	}

	.grid i {
		position: absolute;
		background: var(--surface);
	}
</style>
