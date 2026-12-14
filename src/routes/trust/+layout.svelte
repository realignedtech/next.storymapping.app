<script>
	import { page } from '$app/stores';
	import ChevronDown from '@lucide/svelte/icons/chevron-down';
	import Menu from '@lucide/svelte/icons/menu';
	import ShieldCheck from '@lucide/svelte/icons/shield-check';
	import PageHero from '$lib/components/PageHero.svelte';
	import SiteShell from '$lib/components/SiteShell.svelte';
	import TrustSidebar from '$lib/components/TrustSidebar.svelte';
	import { trustNavigation, trustPageFor } from '$lib/trust/navigation.js';
	import { canonicalUrlFor, siteOrigin } from '$lib/seo/canonical.js';
	import { breadcrumbSchema } from '$lib/seo/schema.js';

	let { children } = $props();
	let mobileMenuOpen = $state(false);

	let currentRoute = $derived($page.url.pathname.replace(/\/$/, '') || '/trust');
	let currentPage = $derived(trustPageFor(currentRoute));
	let isOverview = $derived(currentRoute === '/trust');
	let canonicalUrl = $derived(canonicalUrlFor($page.url.pathname));
	let structuredData = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'WebPage',
			name: currentPage.title,
			description: currentPage.description,
			url: canonicalUrl,
			isPartOf: { '@id': `${siteOrigin}/#website` }
		},
		breadcrumbSchema([
			{ name: 'Home', url: siteOrigin },
			{ name: 'Trust Center', url: `${siteOrigin}/trust` },
			...(isOverview ? [] : [{ name: currentPage.title, url: canonicalUrl }])
		])
	]);
</script>

<SiteShell
	headTitle={`Story Maps for Jira - ${currentPage.title}`}
	description={currentPage.description}
	jsonLd={structuredData}
>
	<PageHero id="trust-title" title={currentPage.title} description={currentPage.description} size={isOverview ? 'compact' : 'reading'}>
		{#snippet label()}
			<ShieldCheck size={16} />
			<a href="/trust" class="underline-offset-4 hover:underline">Realigned Trust Center</a>
		{/snippet}
	</PageHero>

	<div class="realigned-band">
		<div class="reading-layout">
			{#if isOverview}
				{@render children()}
			{:else}
				<button
					type="button"
					class="reading-menu realigned-card"
					onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
					aria-expanded={mobileMenuOpen}
					aria-controls="trust-navigation"
				>
					<span class="flex items-center gap-2">
						<Menu size={16} class="text-[var(--accent-cyan)]" />
						Browse Trust Center
					</span>
					<ChevronDown size={16} class={mobileMenuOpen ? 'rotate-180' : ''} />
				</button>
				<div id="trust-navigation" hidden={!mobileMenuOpen} class="realigned-card mb-4 p-4 lg:hidden">
					<TrustSidebar navigation={trustNavigation} {currentRoute} onnavigate={() => (mobileMenuOpen = false)} />
				</div>
				<div class="reading-grid">
					<aside class="hidden lg:block">
						<div class="sticky top-28"><TrustSidebar navigation={trustNavigation} {currentRoute} /></div>
					</aside>
					<div class="reading-panel realigned-card">{@render children()}</div>
				</div>
			{/if}
		</div>
	</div>
</SiteShell>
