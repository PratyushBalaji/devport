<script lang="ts">
	import '@fontsource/jetbrains-mono/400.css';
	import '@fontsource/jetbrains-mono/700.css';
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import { onMount } from 'svelte';
	import { inject } from '@vercel/analytics';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { allProjects } from '#lib/data/projects.ts';
	import { site } from '#lib/data/site.ts';
	import { nav } from '#lib/nav.svelte.ts';
	import { clock, localTime, startClock } from '#lib/time.svelte.ts';
	import PathBar from '#lib/components/PathBar.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	let theme = $state<'dark' | 'light'>('dark');

	onMount(() => {
		theme = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
		startClock();
		inject({ mode: import.meta.env.DEV ? 'development' : 'production' });
	});

	function toggleTheme() {
		theme = theme === 'dark' ? 'light' : 'dark';
		document.documentElement.dataset.theme = theme;
		try {
			localStorage.setItem('theme', theme);
		} catch {}
	}

	const path = $derived.by(() => {
		const slug = page.params.slug;
		if (slug) {
			const p = allProjects.find((x) => x.slug === slug);
			return `projects/${p?.slug ?? slug}`;
		}
		return nav.section;
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<meta name="description" content={site.description} />
</svelte:head>

<a class="skip sr-only" href="#main">skip to content</a>

<header>
	<div class="wrap bar">
		<PathBar {path} />
		<nav aria-label="Sections">
			<a href="{resolve('/')}#projects">projects</a>
			<a href="{resolve('/')}#open-source" aria-label="open-source"><span class="long">open-source</span><span class="short">oss</span></a>
			<a href="{resolve('/')}#experience">experience</a>
			<a href="{resolve('/')}#activity">activity</a>
			<button class="theme" onclick={toggleTheme} aria-label="Switch to {theme === 'dark' ? 'light' : 'dark'} theme">
				<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
					><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg
				>
			</button>
		</nav>
	</div>
</header>

<div id="main">
	{@render children()}
</div>

<footer class="wrap">
	<span>
		<a href={site.source}>source</a> · design inspired by <a href={site.inspiredBy.href}>{site.inspiredBy.label}</a>
	</span>
	<span>waterloo, on · {localTime(clock.now)} · built with sveltekit</span>
</footer>

<style>
	.skip:focus {
		position: fixed;
		top: 8px;
		left: 8px;
		width: auto;
		height: auto;
		clip: auto;
		z-index: 20;
		padding: 6px 10px;
		background: var(--surface);
		border-radius: 6px;
	}

	header {
		position: sticky;
		top: 0;
		z-index: 10;
		background: var(--bar);
		backdrop-filter: blur(10px);
		border-bottom: 1px solid var(--border);
	}

	.bar {
		padding-block: 10px;
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: wrap;
		gap: 8px;
	}

	nav {
		display: flex;
		gap: 20px;
		align-items: center;
		font-size: 13px;
		color: var(--muted);
		flex-wrap: wrap;
	}

	.theme {
		width: 44px;
		height: 44px;
		display: grid;
		place-items: center;
		border: 1px solid var(--border);
		border-radius: 8px;
		background: transparent;
		cursor: pointer;
	}

	footer {
		margin-top: 32px;
		padding-block: 20px 40px;
		display: flex;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 10px;
		font-size: 12px;
		color: var(--muted);
		border-top: 1px solid var(--border);
	}

	footer a {
		text-decoration: underline;
		text-decoration-style: dashed;
		text-underline-offset: 3px;
	}

	nav .short {
		display: none;
	}

	/* Keep the section links on one line on phones. */
	@media (max-width: 480px) {
		nav {
			gap: 14px;
		}

		nav .long {
			display: none;
		}

		nav .short {
			display: inline;
		}
	}
</style>
