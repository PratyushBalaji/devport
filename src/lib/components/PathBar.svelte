<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';

	// `path` is the target, e.g. '' | 'projects' | 'projects/trainset-tracker'.
	let { path }: { path: string } = $props();

	// What is currently drawn. Starts at the target so prerendered HTML is correct.
	// svelte-ignore state_referenced_locally
	let shown = $state(path);
	const typing = $derived(shown !== path);

	// Backspace to the longest shared prefix, then type the rest, like a shell prompt.
	$effect(() => {
		const target = path;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			shown = target;
			return;
		}
		let timer: ReturnType<typeof setTimeout>;
		const step = () => {
			if (shown === target) return;
			const deleting = !target.startsWith(shown);
			shown = deleting ? shown.slice(0, -1) : target.slice(0, shown.length + 1);
			timer = setTimeout(step, deleting ? 18 : 38);
		};
		timer = setTimeout(step, 60);
		return () => clearTimeout(timer);
	});

	const SECTIONS = new Set(['projects', 'open-source', 'experience', 'activity']);

	// Each typed segment links to its own level: ~/projects → the projects section,
	// ~/projects/<slug> → that project's page.
	const segments = $derived.by(() => {
		if (!shown) return [];
		const full = path.split('/');
		return shown.split('/').map((text, i) => {
			const name = full[i]?.startsWith(text) ? full[i] : text;
			let href: string = resolve('/');
			if (i === 0 && SECTIONS.has(name)) href = `${resolve('/')}#${name}`;
			else if (i === 1 && full[0] === 'projects') href = resolve('/projects/[slug]', { slug: name });
			return { text, href };
		});
	});

	function toTop(e: MouseEvent) {
		if (page.url.pathname !== resolve('/')) return; // let the link navigate home
		e.preventDefault();
		history.replaceState(history.state, '', resolve('/'));
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}
</script>

<nav class="path" aria-label="Current location">
	<a href={resolve('/')} onclick={toTop} aria-label="Home, back to top">~</a><span class="sep">/</span
	>{#each segments as s, i (i)}<a href={s.href}>{s.text}</a>{#if i < segments.length - 1}<span class="sep">/</span>{/if}{/each}<span
		class="cur"
		class:typing
		aria-hidden="true"
	></span>
</nav>

<style>
	.path {
		font-weight: 700;
		color: var(--accent);
		white-space: nowrap;
	}

	a:hover {
		opacity: 1;
		text-decoration: underline;
		text-underline-offset: 4px;
	}

	.sep {
		opacity: 0.6;
	}

	.cur {
		display: inline-block;
		width: 9px;
		height: 17px;
		margin-left: 3px;
		vertical-align: -3px;
		background: var(--accent);
		animation: blink 1.1s steps(1) infinite;
	}

	/* Solid while typing, like a real terminal cursor. */
	.cur.typing {
		animation: none;
	}

	@keyframes blink {
		50% {
			opacity: 0;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.cur {
			animation: none;
		}
	}
</style>
