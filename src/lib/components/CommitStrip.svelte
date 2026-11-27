<script lang="ts">
	import type { Snippet } from 'svelte';
	import { ago, clock } from '#lib/time.svelte.ts';

	let {
		sha,
		msg,
		date,
		url,
		dot = 'var(--live)',
		children
	}: { sha: string; msg: string; date: string; url: string; dot?: string; children?: Snippet } = $props();
</script>

<a class="strip" href={url} title="{sha} · {msg}">
	<span style="color: {dot}" aria-hidden="true">●</span>
	<span class="accent">{sha}</span>
	<span class="msg">{msg}</span>
	{#if children}<span class="extra">{@render children()}</span>{/if}
	<span class="when">{ago(date, clock.now)}</span>
</a>

<style>
	.strip {
		position: relative;
		z-index: 1;
		display: flex;
		gap: 8px;
		align-items: center;
		font-size: 11px;
		color: var(--muted);
		border-top: 1px dashed var(--border);
		padding-top: 9px;
		white-space: nowrap;
		overflow: hidden;
	}

	.msg {
		color: var(--text);
		overflow: hidden;
		text-overflow: ellipsis;
		flex-shrink: 1;
	}

	.extra {
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.when {
		margin-left: auto;
		padding-left: 8px;
	}
</style>
