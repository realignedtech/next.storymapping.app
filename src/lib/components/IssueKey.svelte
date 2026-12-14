<script>
	import Bookmark from '@lucide/svelte/icons/bookmark';
	import Zap from '@lucide/svelte/icons/zap';

	let { issue, epic = false } = $props();
</script>

<span class="inline-flex shrink-0 items-center gap-1.5 font-medium text-[#1558bc]">
	<span class="grid size-[1.2em] place-items-center rounded-[3px] text-white {epic ? 'bg-[#8763d5]' : 'bg-[#4baf50]'}">
		{#if epic}
			<Zap size="0.9em" fill="currentColor" />
		{:else}
			<Bookmark size="0.85em" fill="currentColor" />
		{/if}
	</span>
	{issue.key}
</span>
