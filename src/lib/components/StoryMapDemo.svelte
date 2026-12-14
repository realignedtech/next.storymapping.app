<script>
	import { tick } from 'svelte';
	import ArrowLeftRight from '@lucide/svelte/icons/arrow-left-right';
	import CalendarDays from '@lucide/svelte/icons/calendar-days';
	import Layers from '@lucide/svelte/icons/layers';
	import Ellipsis from '@lucide/svelte/icons/ellipsis';
	import LockKeyhole from '@lucide/svelte/icons/lock-keyhole';
	import MousePointer2 from '@lucide/svelte/icons/mouse-pointer-2';
	import Package from '@lucide/svelte/icons/package';
	import ShoppingBag from '@lucide/svelte/icons/shopping-bag';
	import IssueKey from './IssueKey.svelte';
	import { epics, issues, lanes } from './storyMapExample.js';

	const statuses = ['To do', 'In progress', 'Done'];
	let mode = $state('sprint');
	let cards = $state(issues.map((issue) => ({ ...issue })));
	let dragging = $state(null);
	let target = $state(null);
	let draft = $state(null);
	let dialog;
	let board;

	// Both views project the same issues. Moving a card changes just the
	// selected assignment and epic, preserving its other assignment.
	const rows = $derived(lanes[mode].map((name, lane) => {
		const items = cards.filter((card) => card[mode] === lane);
		return {
			name,
			columns: epics.map((_, col) => items.filter((card) => card.epic === col)),
			totals: statuses.map((status) =>
				items.reduce((sum, item) => sum + (item.status === status ? item.points : 0), 0))
		};
	}));

	function startDrag(event, card) {
		dragging = card;
		event.dataTransfer.effectAllowed = 'move';
		event.dataTransfer.setData('text/plain', card.key);
	}

	function dragOver(event, lane, col) {
		if (!dragging) return;
		event.preventDefault();
		const siblings = [...event.currentTarget.children];
		const before = siblings.find((element) => {
			const rect = element.getBoundingClientRect();
			return event.clientY < rect.top + rect.height / 2;
		});
		target = { lane, col, before: before?.dataset.key };
	}

	function endDrag() {
		dragging = null;
		target = null;
	}

	function drop(event) {
		if (!dragging || !target) return;
		event.preventDefault();
		if (dragging.key !== target.before) {
			const remaining = cards.filter((card) => card !== dragging);
			dragging[mode] = target.lane;
			dragging.epic = target.col;
			const index = target.before ? remaining.findIndex((card) => card.key === target.before) : remaining.length;
			remaining.splice(index, 0, dragging);
			cards = remaining;
		}
		endDrag();
	}

	async function edit(card) {
		draft = { ...card };
		await tick();
		dialog.showModal();
	}

	async function save(event) {
		event.preventDefault();
		const card = cards.find((item) => item.key === draft.key);
		Object.assign(card, draft);
		dialog.close();
		await tick();
		board.querySelector(`[data-key="${card.key}"]`)?.focus();
	}
</script>

<section class="demo product-frame" aria-label="Interactive Story Maps for Jira example">
	<div class="browser" aria-hidden="true">
		<span class="lights"></span>
		<span class="inline-flex items-center gap-2"><LockKeyhole size={12} /> Story Maps for Jira</span>
	</div>
	<div class="toolbar">
		<div class="flex items-center gap-3">
			<span class="grid size-9 place-items-center rounded bg-blue-100 text-blue-800"><ShoppingBag size={21} /></span>
			<div>
				<p class="text-xs font-medium text-[#1558bc]">Online store</p>
				<p class="text-xl font-semibold leading-tight">User story map</p>
			</div>
		</div>
		<p class="hint"><MousePointer2 size={15} /> Drag a story or select it to edit</p>
		<div class="views" role="group" aria-label="Swimlanes">
			<button type="button" aria-pressed={mode === 'sprint'} onclick={() => mode = 'sprint'}>
				<CalendarDays size={16} /> Sprints
			</button>
			<button type="button" aria-pressed={mode === 'release'} onclick={() => mode = 'release'}>
				<Package size={16} /> Releases
			</button>
		</div>
	</div>

	<p class="scroll-hint"><ArrowLeftRight size={14} /> Scroll across or select a story to edit</p>
	<div class="board-wrap" bind:this={board}>
		<div class="board">
			<div class="row">
				{#each epics as epic}
					<div class="card epic" style:border-top-color={epic.color}>
						<strong>{epic.title}</strong>
						<div class="meta"><IssueKey issue={epic} epic /></div>
					</div>
				{/each}
			</div>
			{#each rows as row, lane}
				<div class="lane-header">
					<Layers size={16} />
					<strong>{row.name}</strong>
					{#if mode === 'sprint' && lane === 0}
						<span class="rounded bg-blue-100 px-1.5 py-0.5 text-xs font-semibold text-blue-900">Active</span>
					{/if}
					<div class="ml-1 flex gap-1">
						{#each row.totals as total, index}
							<span class="count" data-status={statuses[index]} title="{statuses[index]}: {total} story points">
								<span class="sr-only">{statuses[index]} story points: </span>{total}
							</span>
						{/each}
					</div>
				</div>
				<div class="row">
					{#each row.columns as column, col}
						{@const active = target?.lane === lane && target?.col === col}
						<div
							class="cell" class:active class:append={active && !target.before}
							role="group" aria-label="{row.name}, {epics[col].title}"
							ondragover={(event) => dragOver(event, lane, col)}
							ondragleave={(event) => {
								if (active && !event.currentTarget.contains(event.relatedTarget)) target = null;
							}}
							ondrop={drop}
						>
							{#each column as card (card.key)}
								<button
									type="button" class="card story" data-key={card.key}
									class:dragging={dragging === card} class:before={target?.before === card.key}
									draggable="true" ondragstart={(event) => startDrag(event, card)} ondragend={endDrag}
									aria-haspopup="dialog" onclick={() => edit(card)}
								>
									<span class="flex items-start justify-between gap-1">
										{card.title} <Ellipsis size={16} class="shrink-0 text-slate-500" />
									</span>
									<span class="meta">
										<IssueKey issue={card} />
										<span class="avatar" data-owner={card.owner}>{card.owner}</span>
										<span class="estimate">{card.points}<span class="sr-only"> story points</span></span>
										<span class="status" data-status={card.status} title={card.status}><span class="sr-only">{card.status}</span></span>
									</span>
								</button>
							{/each}
						</div>
					{/each}
				</div>
			{/each}
		</div>
	</div>
</section>

<dialog bind:this={dialog} aria-label={draft ? `Edit ${draft.key}: ${draft.title}` : 'Edit demo issue'} class="m-auto w-[min(24rem,92vw)] rounded-xl p-6 text-[#172b4d] shadow-xl backdrop:bg-slate-950/40">
	{#if draft}
		<form onsubmit={save}>
			<div class="text-sm"><IssueKey issue={draft} /></div>
			<h2 class="mb-5 mt-1 text-2xl font-bold">{draft.title}</h2>
			<label>Epic
				<select bind:value={draft.epic}>
					{#each epics as epic, i}<option value={i}>{epic.title}</option>{/each}
				</select>
			</label>
			<label>Sprint
				<select bind:value={draft.sprint}>
					{#each lanes.sprint as name, i}<option value={i}>{name}</option>{/each}
				</select>
			</label>
			<label>Fix version
				<select bind:value={draft.release}>
					{#each lanes.release as name, i}<option value={i}>{name}</option>{/each}
				</select>
			</label>
			<div class="mt-6 flex justify-end gap-4 text-sm font-semibold">
				<button type="button" onclick={() => dialog.close()}>Cancel</button>
				<button type="submit" class="rounded bg-blue-700 px-4 py-2 text-white hover:bg-blue-800">Update demo</button>
			</div>
		</form>
	{/if}
</dialog>

<style>
	.demo {
		container-type: inline-size;
		color: #172b4d;
		font-size: 0.875rem;
		line-height: 1.4;
		text-align: left;
	}
	.browser {
		position: relative;
		display: flex;
		justify-content: center;
		padding: 0.55rem;
		background: var(--board-surface);
		border-bottom: 1px solid var(--board-lane);
		color: #505f79;
		font-size: 0.75rem;
	}
	.lights {
		position: absolute;
		inset: 50% auto auto 1rem;
		transform: translateY(-50%);
		width: 0.625rem;
		height: 0.625rem;
		border-radius: 50%;
		background: #ff6259;
		box-shadow: 1rem 0 #fbbf24, 2rem 0 #32c84a;
	}
	.toolbar, .views, .views button, .hint, .meta, .lane-header {
		display: flex;
		align-items: center;
		gap: 0.45rem;
	}
	.toolbar {
		padding: 1rem 1.25rem;
		justify-content: space-between;
		border-bottom: 1px solid var(--board-lane);
	}
	.hint { margin-left: auto; margin-right: 0.75rem; color: #44546f; font-size: 0.8125rem; }
	.views { border-radius: 5px; background: var(--board-surface); gap: 0.125rem; padding: 0.2rem; }
	.views button { padding: 0.5rem 0.8rem; border-radius: 4px; font-weight: 600; justify-content: center; }
	.views button:hover { background: var(--bg-surface-strong); }
	.views button[aria-pressed="true"] { background: #0c66e4; color: white; }
	.scroll-hint { display: none; }
	.board-wrap { position: relative; overflow-x: auto; background: var(--board-surface); }
	.board { min-width: 57rem; padding: 1.25rem; }
	.row { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 0.625rem; }
	.card {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0.75rem;
		background: white;
		border-radius: 5px;
		box-shadow: 0 1px 2px rgb(9 30 66 / 18%), 0 0 0 1px rgb(9 30 66 / 7%);
	}
	.epic { border-top: 4px solid; }
	strong { font-weight: 600; font-size: 0.9375rem; }
	.meta { font-size: 0.75rem; gap: 0.4rem; }
	.avatar {
		border-radius: 50%;
		margin-left: auto;
		padding: 0.3rem;
		line-height: 1.25;
		text-align: center;
		font-size: 0.625rem;
		font-weight: 600;
		background: #cce0ff;
	}
	.avatar[data-owner="JS"] { background: #e7defc; }
	.avatar[data-owner="NK"] { background: #ffedab; }
	.estimate, .count {
		padding: 0.125rem 0.35rem;
		border-radius: 3px;
		background: var(--board-lane);
		font-size: 0.75rem;
		font-weight: 600;
	}
	.status { width: 0.9rem; height: 0.9rem; border-radius: 3px; }
	[data-status="To do"] { background: #44546f; color: white; }
	[data-status="In progress"] { background: #f5cd47; }
	[data-status="Done"] { background: #1f845a; color: white; }
	.lane-header { position: sticky; left: 1rem; width: fit-content; padding: 1.25rem 0 0.7rem; }
	.cell {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		border-radius: 5px;
		background: var(--board-lane);
		min-height: 5rem;
	}
	.story { cursor: grab; text-align: left; font-weight: 500; scroll-margin: 6rem 1rem 1rem; }
	.story:hover { background: var(--bg-surface-hover); }
	.dragging { opacity: 0.45; }
	.active { background: #cce0ff; outline: 1px dashed #0c66e4; }
	.before { box-shadow: 0 -3px #0c66e4; }
	.append { box-shadow: 0 3px #0c66e4; }
	label { display: block; margin-top: 1rem; font-size: 0.875rem; font-weight: 600; }
	select {
		display: block;
		width: 100%;
		margin-top: 0.3rem;
		border: 1px solid #8590a2;
		border-radius: 4px;
		padding: 0.55rem;
		background: white;
		font-weight: 400;
	}
	@container (max-width: 57rem) {
		.hint { display: none; }
		.scroll-hint {
			display: flex;
			align-items: center;
			justify-content: center;
			gap: 0.5rem;
			padding-top: 0.75rem;
			color: #44546f;
			font-size: 0.75rem;
			background: var(--board-surface);
		}
		.board { padding: 1rem; }
	}
	@container (max-width: 30rem) {
		.toolbar { flex-direction: column; align-items: stretch; gap: 0.9rem; padding: 1rem; }
		.views button { flex: 1; }
		.lights { width: 0.45rem; height: 0.45rem; box-shadow: 0.7rem 0 #fbbf24, 1.4rem 0 #32c84a; }
	}
</style>
