<script>
	import { page } from '$app/stores';

	let { tabs = [], active = '', backHref = '', backLabel = '', wide = false } = $props();
	let sourcePage = $derived($page.url.pathname === '/' ? '/' : $page.url.pathname.replace(/\/+$/, ''));
</script>

<div class="sticky top-20 z-40 border-b border-[var(--border-subtle)] bg-white">
	<div class="site-container {wide ? 'max-w-[90rem]' : ''}">
		<div class="flex flex-col items-center justify-between sm:flex-row">
			<nav aria-label="Product sections" class="grid w-full grid-cols-[2fr_3fr] sm:flex sm:w-auto">
				{#each tabs as tab}
					<a href={tab.href} data-umami-event="docs_journey" data-umami-event-destination={tab.href} data-umami-event-source-page={sourcePage} data-umami-event-placement="product_tabs" class="flex items-center justify-center gap-1.5 border-b-2 px-1 py-2 text-[0.8125rem] font-medium leading-tight transition-colors sm:gap-2 sm:px-4 sm:py-3 sm:text-sm {active === tab.id ? 'border-[var(--accent-cyan)] bg-[var(--bg-surface-hover)] text-[var(--accent-cyan)]' : 'border-transparent text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'}">
						{#if tab.icon}<img src={tab.icon} width="16" height="16" alt="" decoding="async" class="h-4 w-4 shrink-0" />{/if}
						<span class="text-balance">{tab.label}</span>
						{#if tab.badge}<span class="rounded bg-[var(--action-soft)] px-1.5 py-0.5 text-xs font-semibold text-[var(--accent-cyan)]">{tab.badge}</span>{/if}
					</a>
				{/each}
			</nav>

			{#if backHref}
				<a href={backHref} class="text-link py-2 text-sm">
					<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m10 19-7-7 7-7m-7 7h18" /></svg>
					{backLabel}
				</a>
			{/if}
		</div>
	</div>
</div>
