<script>
	import { page } from '$app/stores';
	import { marketplaceListingId, marketplaceProduct } from '$lib/seo/marketplace.js';

	let {
		name,
		eyebrow,
		description,
		iconSrc,
		iconAlt,
		features = [],
		marketplaceLink,
		marketplaceLabel,
		detailsHref,
		detailsLabel,
		featured = false
	} = $props();
	let sourcePage = $derived($page.url.pathname === '/' ? '/' : $page.url.pathname.replace(/\/+$/, ''));
	let listingId = $derived(marketplaceListingId(marketplaceLink));
	let product = $derived(marketplaceProduct(marketplaceLink));
	let intent = $derived('trial');
</script>

<article class:featured class="realigned-card edition-card">
	<div class="flex items-start justify-between gap-4">
		<div>
			<p class="section-label">{eyebrow}</p>
			<h3 class="mt-3 text-2xl font-bold tracking-tight">{name}</h3>
		</div>
		<img src={iconSrc} width="48" height="48" alt={iconAlt} decoding="async" class="h-12 w-12 flex-none" />
	</div>

	<p class="mt-5 min-h-14 leading-7 text-[var(--text-secondary)]">{description}</p>

	<ul class="mt-7 space-y-3 border-t border-[var(--border-subtle)] pt-6">
		{#each features as feature}
			<li class="flex items-start gap-3 text-sm leading-6 text-[var(--text-secondary)]">
				<svg class="mt-1 h-4 w-4 flex-none text-[var(--accent-cyan)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m5 12 4 4L19 6" />
				</svg>
				{feature}
			</li>
		{/each}
	</ul>

	<div class="mt-8 flex flex-col items-start gap-4">
		<a
			href={marketplaceLink}
			target="_blank"
			rel="noreferrer"
			data-umami-event="marketplace_click"
			data-umami-event-product={product}
			data-umami-event-listing-id={listingId}
			data-umami-event-intent={intent}
			data-umami-event-source-page={sourcePage}
			data-umami-event-placement="edition_card"
			class={featured ? 'realigned-primary-button' : 'realigned-secondary-button'}
		>{marketplaceLabel}</a>
		<a href={detailsHref} class="text-link">
			{detailsLabel} <span aria-hidden="true">→</span>
		</a>
	</div>
</article>

<style>
	.edition-card {
		display: flex;
		height: 100%;
		flex-direction: column;
		padding: 2rem;
	}

	.edition-card.featured {
		border-color: var(--accent-cyan);
	}

	.edition-card ul { flex: 1; }

	@media (max-width: 639px) {
		.edition-card { padding: 1.5rem; }
	}
</style>
