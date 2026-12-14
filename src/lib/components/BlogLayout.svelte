<script>
	import Header from './Header.svelte';
	import PageHero from './PageHero.svelte';
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';
	import { page } from '$app/stores';
	import { canonicalUrlFor, siteOrigin } from '$lib/seo/canonical.js';
	import { articleSchema, breadcrumbSchema, videoObjectSchema } from '$lib/seo/schema.js';
	import { articles } from '$lib/articles.js';
	import lastmodByPath from '$lib/seo/lastmod.json';
	import { formatDate } from '$lib/seo/date.js';

	let { 
		meta = {}, 
		title = "Story Maps", 
		marketplaceLink = "https://marketplace.atlassian.com/1224357", 
		demoLink = "",
		children
	} = $props();

	let showImage = $state(null);

	function handleImageClick(src) {
		showImage = src;
	}

	function closeModal() {
		showImage = null;
	}

	const APP_LINK = "https://marketplace.atlassian.com/apps/1224357";
	let sourcePage = $derived($page.url.pathname === '/' ? '/' : $page.url.pathname.replace(/\/+$/, ''));
	let relatedArticles = $derived(articles.filter((article) => article.href !== sourcePage));
	let author = $derived(meta.author || '');
	let publishedTime = $derived(meta.date ? new Date(`${meta.date}T00:00:00Z`).toISOString() : '');
	let modifiedTime = $derived(lastmodByPath[sourcePage] || publishedTime);
	let shareImage = $derived(meta.highlight ? `${siteOrigin}${meta.highlight}` : `${siteOrigin}/realignedOG.png`);
	let structuredData = $derived.by(() => {
		if (!meta.title) return [];
		const schemas = [
			articleSchema({
				headline: meta.title,
				description: meta.description,
				url: canonicalUrlFor($page.url.pathname),
				datePublished: publishedTime,
				dateModified: modifiedTime,
				author,
				image: shareImage
			}),
			breadcrumbSchema([
				{ name: 'Home', url: siteOrigin },
				{ name: 'Articles', url: `${siteOrigin}/blog` },
				{ name: meta.title, url: canonicalUrlFor($page.url.pathname) }
			])
		];
		if (meta.video) {
			schemas.push(videoObjectSchema(meta.video));
		}
		return schemas;
	});
</script>

<svelte:head>
	{#if meta.preloadImage}
		<link rel="preload" as="image" href={meta.preloadImage} fetchpriority="high" />
	{/if}
</svelte:head>

<div class="flex flex-col min-h-screen">
<Header
	title={meta.title || "Blog"}
	description={meta.description || "Story Maps Blog"}
	ogType={meta.title ? 'article' : 'website'}
	{publishedTime}
	{modifiedTime}
	image={shareImage}
	jsonLd={structuredData}
/>

<!-- Modal for images -->
{#if showImage}
	<div class="image-overlay" role="dialog" aria-label="Expanded article image" tabindex="-1" onclick={closeModal} onkeydown={(e) => e.key === 'Escape' && closeModal()}>
		<img src={showImage} alt="" />
	</div>
{/if}

<main class="realigned-band flex-1">
	<article aria-labelledby="article-title">
		<PageHero id="article-title" size="compact" title={meta.title}>
			{#snippet label()}
				<a href="/blog" class="inline-flex items-center gap-2 underline-offset-4 hover:underline"><ArrowLeft size={16} /> Blog</a>
			{/snippet}
			{#snippet metadata()}
				{author ? `${author} · ` : ''}<time datetime={publishedTime}>{formatDate(publishedTime)}</time>
				{#if modifiedTime.slice(0, 10) > meta.date}
					· Updated <time datetime={modifiedTime}>{formatDate(modifiedTime)}</time>
				{/if}
			{/snippet}
		</PageHero>

		<div class="site-container max-w-4xl py-10 sm:py-16">
			{#if meta.highlight}
				<button type="button" onclick={() => handleImageClick(meta.highlight)} class="product-frame mx-auto mb-10 block max-w-full cursor-zoom-in">
					<img src={meta.highlight} width={meta.highlightWidth} height={meta.highlightHeight} alt={meta.highlightAlt || ""} />
				</button>
			{/if}

			<div class="prose site-prose sm:prose-lg">
				{@render children()}
			</div>

			<!-- Related reading -->
			{#if relatedArticles.length > 0}
				<section aria-labelledby="related-title" class="mt-16 border-t border-[var(--border-subtle)] pt-10">
					<h2 id="related-title" class="text-3xl font-bold tracking-tight">Related reading</h2>
					<ul class="mt-6 grid list-none gap-4 p-0 sm:grid-cols-2">
						{#each relatedArticles as article}
							<li>
								<a href={article.href} class="realigned-card interactive-card group block h-full p-5">
									<span class="font-heading text-xl font-bold leading-tight tracking-tight group-hover:text-[var(--accent-cyan)]">{article.title}</span>
									<span class="mt-2 block text-sm leading-6 text-[var(--text-secondary)]">{article.description}</span>
								</a>
							</li>
						{/each}
					</ul>
					<p class="lead mt-6">
						New to the map? Read the <a href="/docs/getting-started" class="inline-link">Getting Started guide</a>, then compare <a href="/free-app" class="inline-link">Story Maps for Jira</a> and <a href="/showcase/advanced" class="inline-link">Advanced Story Maps</a>.
					</p>
				</section>
			{/if}

		</div>
		<section class="realigned-hero px-4 py-16 text-center sm:py-20">
			<h2 class="section-title">Install Story Maps for Jira</h2>
			<p class="lead mx-auto mt-4 max-w-2xl">
				Story Maps for Jira is available from the Atlassian Marketplace. Install it on your Jira site and open it from any Jira Software project.
			</p>
			<a href={APP_LINK} target="_blank" rel="noreferrer" data-umami-event="marketplace_click" data-umami-event-product="story_maps" data-umami-event-listing-id="1224357" data-umami-event-intent="trial" data-umami-event-source-page={sourcePage} data-umami-event-placement="article_footer" class="realigned-primary-button mt-8">
				Install the app
			</a>
		</section>
	</article>
</main>

</div>

<style>
	:global(.article-demo) {
		display: block;
		width: 100%;
		max-width: 48rem;
		height: auto;
		margin: 3rem auto;
	}

	:global(.article-mockup) {
		margin: 3rem 0;
	}

	:global(.article-mockup figcaption) {
		margin-top: 1rem;
		color: var(--text-secondary);
		font-size: 0.95rem;
		line-height: 1.6;
		text-align: center;
	}
</style>
