<script lang="ts">
	import type { Problem } from '#lib/server/github.ts';

	// "→ Count Pairs of Points With Distance k · medium", shown after `soln: N` commits.
	let { problem }: { problem: Problem } = $props();
	const color = $derived({ easy: 'var(--easy)', medium: 'var(--med)', hard: 'var(--hard)' }[problem.difficulty]);
</script>

<span class="problem">→ {problem.title} · <span style="color: {color}">{problem.difficulty}</span></span>

<style>
	.problem {
		color: var(--muted);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
</style>
