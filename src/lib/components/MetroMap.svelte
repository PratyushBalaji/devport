<script lang="ts">
	// Namma Metro network, traced from the route map in PratyushBalaji/trainset-tracker.
	// Colours come from CSS variables, so the map follows the theme.
	const lines: { color: string; d: string }[] = [
		{ color: 'silver', d: 'M 362.35563,358.57611 321.25985,317.48033 H 75.590552' },
		{ color: 'orange', d: 'm 549.61508,631.18108 h 3.39005 -99.46182 L 293.60089,471.23865 239.88246,417.52022 V 311.8175 l 41.84595,0.0174 v -93.85561 l 110.66697,-110.66697 106.50226,-2e-5 7.45174,2.34538 33.31359,-0.0641' },
		{ color: 'red', d: 'm 498.79998,107.80059 v 340.71937 l 94.48819,94.37904 122.57952,0.4281 5.92442,5.1927 55.70265,0.14648 228.16724,226.47839' },
		{ color: 'purple', d: 'm 1052.2352,196.53544 v 52.91339 c 0,0 -0.2751,18.89764 -18.8977,18.89764 h -31.7627 c 0,0 -14.06257,-1.18919 -14.06257,14.06258 v 21.02514 c 0,0 -0.19653,18.60844 -18.60845,18.60844 h -37.08177 c 0,0 -17.01782,0.63871 -17.01782,-17.01781 v -23.25748 c 0,0 0.231,-13.13886 -15.27662,-13.42087 h -75.52755 l -11.60609,0.10476 -14.91361,-0.10476 -58.54867,56.69292 h -38.02619 v 22.67716 h -41.56498 l -20.60031,20.60031 H 574.48819 L 542.5493,336.37797 h -20.97449 l -22.67717,22.67717 H 336.37796 l -22.67717,22.67716 v 64.25198 L 168.07143,591.61363' },
		{ color: 'green', d: 'M 83.149607,100.76805 H 291.02363 l 104.56163,104.56163 v 13.88293 l -32.75061,30.23622 v 34.01575 h 64.25197 l 30.23622,30.23622 V 457.32285 H 480 l 0.0174,118.10337 h -20.36366 v 64.2623 l -127.4257,128.49101' },
		{ color: 'yellow', d: 'm 485.64651,565.3342 0.0182,8.05279 0.005,2.03923 h 141.73224 l 198.40519,199.51496' },
		{ color: 'blue', d: 'm 635.46157,575.43663 54.01187,0.0332 32.45107,-32.45107 102.41666,0.0395 45.39388,-45.39388 0.0869,-177.6378 -57.33039,-55.06799 -14.58117,-0.007' },
		{ color: 'blue', d: 'm 642.1756,-154.96066 h -70.29519 -9.87067 l -22.93219,18.03677 -40.17991,31.0971 v 212.0141 l 43.52417,-0.002 6.20954,1.07101 119.08899,0.0557 95.54885,95.54885 -0.17678,75.89635 17.28989,0.10228 12.44478,-10.95078 2.65132,-5.0084 2.3878,-0.0707' },
		{ color: 'pink', d: 'M 554.19233,771.06478 V 457.32285 l 29.58704,-29.58703 v -90.6477 l -19.68142,-9.61804 64.20914,-220.15777' }
	];

	const path = (c: string) => lines.filter((l) => l.color === c);

	// [line index, train length, seconds per trip, reverse direction, start offset]
	const trains: [number, number, number, boolean, number][] = [
		[3, 12, 38, false, 0],
		[3, 12, 38, true, -17],
		[4, 14, 31, true, 0],
		[4, 14, 31, false, -13],
		[5, 30, 16, false, 0],
		[8, 20, 24, true, 0],
		[2, 16, 27, true, 0],
		[1, 18, 29, false, 0],
		[6, 22, 20, false, 0],
		[7, 14, 26, true, 0]
	];
</script>

<svg class="map" aria-hidden="true" viewBox="60 0 1040 980" preserveAspectRatio="xMidYMid meet" fill="none" stroke-linecap="round" stroke-linejoin="round">
	<g transform="translate(1.889765,181.63843)" stroke-width="9">
		{#each lines as l, i (i)}
			<path d={l.d} style="stroke: var(--l-{l.color})" />
		{/each}
	</g>
	<g class="trains" transform="translate(1.889765,181.63843)" stroke-width="14" style="stroke: var(--train)">
		{#each trains as [i, len, dur, rev, begin], k (k)}
			<path d={lines[i].d} pathLength="1000" stroke-dasharray="{len} {1000 - len}">
				<animate
					attributeName="stroke-dashoffset"
					from={rev ? 0 : 1000}
					to={rev ? 1000 : 0}
					dur="{dur}s"
					begin="{begin}s"
					repeatCount="indefinite"
				/>
			</path>
		{/each}
	</g>
</svg>

<style>
	.map {
		width: 100%;
		height: 100%;
		opacity: var(--map-opacity);
	}

	@media (prefers-reduced-motion: reduce) {
		.trains {
			display: none;
		}
	}
</style>
