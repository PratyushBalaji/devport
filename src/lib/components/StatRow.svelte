<script lang="ts">
	// Small "live" widget inside a project card: a caption, coloured numbers and a split bar.
	let {
		caption,
		stats = [],
		bars = []
	}: {
		caption: string;
		stats?: { v: string; k: string; c: string }[];
		bars?: { pct: number; c: string; label: string }[];
	} = $props();
</script>

<div class="widget">
	<span>{caption}</span>
	{#if stats.length}
		<div class="stats">
			{#each stats as s (s.k)}
				<div><b style="color: {s.c}">{s.v}</b><span>{s.k}</span></div>
			{/each}
		</div>
	{/if}
	{#if bars.length}
		<div class="bar" role="img" aria-label={bars.map((b) => `${b.label} ${b.pct.toFixed(1)}%`).join(', ')}>
			{#each bars as b (b.label)}
				<span style="width: {b.pct}%; background: {b.c}"></span>
			{/each}
		</div>
	{/if}
</div>

<style>
	.widget {
		font-size: 11px;
		color: var(--muted);
		background: var(--code);
		border-radius: 6px;
		padding: 7px 10px;
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.stats {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 6px;
	}

	.stats div {
		display: flex;
		flex-direction: column;
		line-height: 1.3;
	}

	.stats b {
		font-size: 15px;
	}

	.stats span {
		font-size: 10px;
	}

	.bar {
		display: flex;
		height: 6px;
		border-radius: 3px;
		overflow: hidden;
		gap: 2px;
	}
</style>
