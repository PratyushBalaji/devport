// A shared clock. It holds the build time during prerendering and starts ticking
// once the page is running in the browser, so relative times stay fresh.
export const clock = $state({ now: Date.now(), live: false });

export function startClock() {
	if (clock.live) return;
	clock.live = true;
	clock.now = Date.now();
	setInterval(() => (clock.now = Date.now()), 30_000);
}

export function ago(iso: string, now = clock.now): string {
	const s = Math.max(0, (now - new Date(iso).getTime()) / 1000);
	if (s < 3600) return `${Math.max(1, Math.round(s / 60))}m ago`;
	if (s < 86400) return `${Math.round(s / 3600)}h ago`;
	const d = Math.round(s / 86400);
	if (d < 30) return `${d}d ago`;
	const mo = Math.round(d / 30.4);
	if (mo < 12) return `${mo}mo ago`;
	return `${Math.round(d / 365)}y ago`;
}

export function localTime(now = clock.now): string {
	return new Intl.DateTimeFormat('en-CA', {
		hour: 'numeric',
		minute: '2-digit',
		timeZone: 'America/Toronto'
	})
		.format(now)
		.toLowerCase()
		.replace(/\./g, '');
}
