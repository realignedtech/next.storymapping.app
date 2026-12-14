<script>
	import CalendarDays from '@lucide/svelte/icons/calendar-days';
	import Check from '@lucide/svelte/icons/check';
	import MousePointer2 from '@lucide/svelte/icons/mouse-pointer-2';
	import Package from '@lucide/svelte/icons/package';
	import IssueKey from './IssueKey.svelte';
	import { epics, issues, lanes } from './storyMapExample.js';

	let { view } = $props();
	const payment = issues.find((issue) => issue.key === 'SMD-13');
	const coupon = issues.find((issue) => issue.key === 'SMD-18');
	const checkout = epics[payment.epic];
</script>

{#snippet story(issue)}
	<div class="paper story">
		<strong>{issue.title}</strong>
		<div class="flex items-center justify-between">
			<IssueKey {issue} />
			<span class="rounded bg-slate-100 px-1.5 font-semibold">{issue.points}</span>
		</div>
	</div>
{/snippet}

<div class="product-plate plate {view}" aria-hidden="true">
	{#if view === 'hierarchy'}
		<div class="tree">
			<div class="paper parent" style:border-top-color={checkout.color}>
				<strong>{checkout.title}</strong>
				<IssueKey issue={checkout} epic />
			</div>
			<div class="branches"></div>
			<div class="grid grid-cols-2 gap-[1em]">
				{@render story(payment)}
				{@render story(coupon)}
			</div>
		</div>
	{:else if view === 'sprint'}
		<div class="paper lane">
			<strong class="flex items-center gap-2"><CalendarDays size="1.1em" /> {lanes.sprint[payment.sprint]}</strong>
			<div class="slot"></div>
		</div>
		<div class="lifted">
			{@render story(payment)}
			<MousePointer2 class="absolute -bottom-3 right-3 text-white drop-shadow-md" size="2.3em" fill="#172b4d" strokeWidth={1.6} />
		</div>
	{:else}
		<div class="paper issue">
			<IssueKey issue={coupon} />
			<strong>{coupon.title}</strong>
			<div class="field"><span>Sprint</span>{lanes.sprint[coupon.sprint]}</div>
			<div class="field"><span>Fix version</span></div>
		</div>
		<div class="paper assignment">
			<Package size="1.2em" />
			{lanes.release[coupon.release]}
			<Check class="ml-auto" size="1.2em" />
		</div>
	{/if}
</div>

<style>
	.plate {
		display: grid;
		place-items: center;
		container-type: inline-size;
		aspect-ratio: 1.45;
		color: #172b4d;
		line-height: 1.4;
	}
	.hierarchy { --accent: #c4b5fd; }
	.release { --accent: #6ee7b7; }
	.paper {
		display: flex;
		flex-direction: column;
		gap: 0.6em;
		padding: 0.9em;
		border-radius: 0.42em;
		font-size: 3.7cqw;
		background: white;
		box-shadow: 0 0 0 1px rgb(9 30 66 / 9%), 0 0.75em 1.8em -0.6em rgb(9 30 66 / 35%);
	}
	strong { font-size: 1.14em; font-weight: 600; }
	.tree { width: 88%; font-size: 3.7cqw; }
	.parent { width: 54%; margin-inline: auto; border-top: 0.3em solid; }
	.branches {
		width: calc(50% + 0.5em);
		height: 1.4em;
		margin: 1.4em auto 0;
		border: solid white;
		border-width: 2px 2px 0;
		border-radius: 0.5em 0.5em 0 0;
	}
	.branches::before {
		display: block;
		content: '';
		width: 2px;
		margin: calc(-1.4em - 2px) auto 0;
		height: 1.4em;
		background: white;
	}
	.lane, .lifted, .issue, .assignment { position: absolute; }
	.lane { inset: 15% auto auto 11%; width: 63%; background: var(--board-surface); }
	.slot { height: 5.2em; border: 1.5px dashed #388bff; border-radius: 4px; background: #e9f2ff; }
	.lifted { width: 55%; right: 11%; bottom: 20%; font-size: 3.7cqw; transform: rotate(-5deg); }
	.lifted .story { border: 1.5px solid #0c66e4; }
	.issue { top: 14%; left: 12%; width: 70%; padding: 1.2em; }
	.issue strong { font-size: 1.27em; margin-bottom: 0.3em; }
	.field { display: flex; border-top: 1px solid var(--board-lane); padding-top: 0.65em; }
	.field span { color: #44546f; width: 46%; }
	.assignment {
		right: 8%;
		bottom: 16%;
		width: 50%;
		flex-direction: row;
		align-items: center;
		border: 1.5px solid #1f845a;
		color: #146c48;
		font-weight: 600;
		background: #edfff7;
	}
</style>
