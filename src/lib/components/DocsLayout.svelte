<script>
	import { page } from '$app/stores';
	import BookOpen from '@lucide/svelte/icons/book-open';
	import SiteShell from './SiteShell.svelte';
	import DocsNav from './DocsNav.svelte';
	import DocsSidebar from './DocsSidebar.svelte';
	import DocsArticle from './DocsArticle.svelte';
	import DocsToc from './DocsToc.svelte';
	import { BasicNav, ProNav, StoryMapTitles } from '$lib/docs/nav.js';
	import { canonicalPathFor, canonicalUrlFor, sourceRouteFor, siteOrigin } from '$lib/seo/canonical.js';
	import { breadcrumbSchema, techArticleSchema } from '$lib/seo/schema.js';
	import lastmodByPath from '$lib/seo/lastmod.json';

	let {
		meta = {},
		children
	} = $props();

	let mobileMenuOpen = $state(false);
	let headings = $state([]);

	function findNavigationTitle(navigation, route) {
		for (const item of navigation) {
			if (item.link === route) return item.title;
			for (const child of item.children || []) {
				if (`${item.link}${child.link}` === route) return child.title;
			}
		}
		return '';
	}

	let sourceRoute = $derived(sourceRouteFor($page.url.pathname));
	let currentRoute = $derived(sourceRoute.replace('/docs', '') || '/');
	let chunks = $derived(currentRoute.split('/').filter(Boolean));
	let active = $derived.by(() => {
		if (chunks[0] === 'pro' && ['features', 'tutorials', 'support'].includes(chunks[1])) {
			return `/pro/${chunks[1]}`;
		}
		if (chunks[0] === 'pro') return '/pro';
		if (chunks[0] === 'tutorials') return '/tutorials';
		return chunks.length ? `/${chunks[0]}` : '/';
	});
	let isProDocs = $derived(sourceRoute.startsWith('/docs/pro'));
	let currentNav = $derived(isProDocs ? ProNav : BasicNav);
	let currentTitle = $derived(
		findNavigationTitle(currentNav, currentRoute) ||
		StoryMapTitles[chunks[chunks.length - 1]] ||
		(currentRoute === '/' ? StoryMapTitles.intro : 'Documentation')
	);
	let sectionLabel = $derived(isProDocs ? 'Advanced Story Maps documentation' : 'Story Maps documentation');
	let documentTitle = $derived(meta.title || currentTitle);
	let productTitle = $derived(isProDocs ? 'Advanced Story Maps for Jira' : 'Story Maps for Jira');
	let pageDescription = $derived(meta.description || `${currentTitle} documentation for ${productTitle}.`);
	let canonicalUrl = $derived(canonicalUrlFor($page.url.pathname));
	let article = $derived(
		techArticleSchema({
			headline: documentTitle,
			description: pageDescription,
			url: canonicalUrl,
			keywords: `${documentTitle}, ${productTitle}`,
			product: productTitle,
			dateModified: lastmodByPath[canonicalPathFor($page.url.pathname)]
		})
	);
	let structuredData = $derived([
		article,
		breadcrumbSchema([
			{ name: 'Home', url: siteOrigin },
			{ name: 'Documentation', url: `${siteOrigin}/docs` },
			{ name: documentTitle, url: canonicalUrl }
		])
	]);
</script>

<svelte:head>
	{#if meta.preloadImage}
		<link rel="preload" as="image" href={meta.preloadImage} fetchpriority="high" />
	{/if}
</svelte:head>

<SiteShell
	headTitle={`${documentTitle} | ${productTitle}`}
	description={pageDescription}
	jsonLd={structuredData}
>
	{#snippet subnav()}<DocsNav />{/snippet}

	<main class="realigned-band">
		<div class="reading-layout">
			<header class="mb-6 sm:mb-9">
				<p class="flex items-center gap-2 text-sm font-medium text-[var(--accent-cyan)]">
					<BookOpen size={16} class="shrink-0" /> {sectionLabel}
				</p>
				<h1 id="docs-title" class="mt-2 text-3xl font-semibold tracking-tight [overflow-wrap:anywhere] sm:text-4xl">{currentTitle}</h1>
			</header>

			<button
				type="button"
				class="reading-menu realigned-card"
				onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
				aria-expanded={mobileMenuOpen}
				aria-controls="docs-navigation"
			>
				<span class="flex items-center gap-2">
					<svg class="h-4 w-4 text-[var(--accent-cyan)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
					Browse documentation
				</span>
				<svg class:rotate-180={mobileMenuOpen} class="h-4 w-4 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m6 9 6 6 6-6" /></svg>
			</button>

			<div id="docs-navigation" hidden={!mobileMenuOpen} class="realigned-card mb-4 p-4 lg:hidden">
				<DocsSidebar navigation={currentNav} {currentRoute} {active} isPro={isProDocs} onnavigate={() => (mobileMenuOpen = false)} />
			</div>

			<div class="reading-grid xl:grid-cols-[15rem_minmax(0,1fr)_12rem]">
				<aside class="hidden lg:block">
					<div class="sticky top-36">
						<DocsSidebar navigation={currentNav} {currentRoute} {active} isPro={isProDocs} />
					</div>
				</aside>

				<DocsArticle modified={article.dateModified} onheadingschange={(value) => (headings = value)}>
					{@render children()}
				</DocsArticle>

				<aside class="hidden xl:block">
					<div class="sticky top-36 py-2">
						<DocsToc {headings} />
					</div>
				</aside>
			</div>
		</div>
	</main>
</SiteShell>
