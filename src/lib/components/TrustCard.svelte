<script>
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import ShieldCheck from '@lucide/svelte/icons/shield-check';

	let { title, description, href, external = false } = $props();
</script>

<li class="min-w-0 list-none">
	<a
		{href}
		target={external ? '_blank' : undefined}
		rel={external ? 'noreferrer' : undefined}
		class="realigned-card interactive-card flex h-full items-start gap-3 p-5 sm:gap-4 sm:p-6"
	>
		<span class="grid size-9 shrink-0 place-items-center rounded bg-[var(--action-soft)] text-[var(--accent-cyan)]">
			<ShieldCheck size={20} />
		</span>
		<div class="min-w-0 flex-1">
			<h3 class="text-xl font-bold leading-tight tracking-tight [overflow-wrap:anywhere]">{title}</h3>
			<p class="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{description}</p>
		</div>
		<span class="mt-1 text-[var(--accent-cyan)]">
			{#if external}<ArrowUpRight size={18} />{:else}<ArrowRight size={18} />{/if}
		</span>
	</a>
</li>
