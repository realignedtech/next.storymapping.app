<script>
	let { navigation = [], currentRoute = '/trust', onnavigate = () => {} } = $props();
</script>

<div>
	<div class="mb-5 px-2">
		<p class="section-label">Trust Center</p>
		<h2 class="mt-1 text-base font-semibold text-[var(--text-primary)]">Policies & practices</h2>
	</div>

	<nav aria-label="Trust Center pages" class="space-y-1">
		{#each navigation as item}
			<a href={item.href} onclick={onnavigate} class:active={currentRoute === item.href} class="reading-nav-link">
				<span>{item.navTitle || item.title}</span>
				<svg class="h-3.5 w-3.5 flex-none" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m9 5 7 7-7 7" />
				</svg>
			</a>
		{/each}
	</nav>

	<div class="mt-6 border-t border-[var(--border-subtle)] px-2 pt-5">
		<p class="text-xs leading-5 text-[var(--text-muted)]">Have a security concern?</p>
		<a href="mailto:info@realigned.io" class="text-link mt-2 text-sm">
			Contact Realigned
			<svg class="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m5 12 4 4L19 6" /></svg>
		</a>
	</div>
</div>
