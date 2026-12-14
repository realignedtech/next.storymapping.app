<script>
	import SiteShell from '$lib/components/SiteShell.svelte';
	import PageHero from '$lib/components/PageHero.svelte';
	import ShowcaseNav from '$lib/components/ShowcaseNav.svelte';
	import Marketplace from '$lib/components/Marketplace.svelte';
	import { page } from '$app/stores';
	import { canonicalUrlFor } from '$lib/seo/canonical.js';
	import { softwareApplicationSchema } from '$lib/seo/schema.js';

	const APP_LINK = "https://marketplace.atlassian.com/1224417";
	let structuredData = $derived([
		softwareApplicationSchema({
			name: 'Advanced Story Maps for Jira',
			description:
				'Advanced story mapping for Jira with custom-field swimlanes, iteration planning, goal issues, and PNG export.',
			url: canonicalUrlFor($page.url.pathname)
		})
	]);
</script>

<svelte:head>
	<link rel="preload" as="image" href="/main/smhighlight2.png" fetchpriority="high" />
</svelte:head>

<SiteShell
	headTitle="Advanced Story Maps for Jira - The User Story Mapping App"
	description="See how Advanced Story Maps for Jira helps teams group epics under goals, plan iterations with custom-field swimlanes, and export a roadmap as a PNG."
	jsonLd={structuredData}
>
	{#snippet subnav()}<ShowcaseNav currentPage="advanced" />{/snippet}
	<main class="bg-[var(--bg-base)] text-[var(--text-primary)]">
		<PageHero
			id="showcase-title"
			title="Advanced Story Maps for Jira"
			description="Plan your product roadmap in Jira with custom fields, flexible map structures, and release planning for larger teams."
			iconSrc="/smProIcon.svg"
			iconAlt="Advanced Story Maps for Jira Icon"
		>
			<div class="flex items-center justify-center">
				<div class="w-full max-w-6xl">
					<img src="/main/smhighlight2.png" width="2314" height="1604" alt="Advanced Story Maps for Jira Screenshot" fetchpriority="high" decoding="async" class="product-frame" />
				</div>
			</div>
			<Marketplace dark marketplaceLink={APP_LINK} />
		</PageHero>

	<section aria-label="Features" class="site-section">
		<div class="site-container">
			<div class="text-center mb-16">
				<h2 class="section-title mb-4">Features</h2>
				<p class="lead mx-auto max-w-2xl">Advanced Story Maps covers custom-field swimlanes, iteration planning, goal issues, and PNG export.</p>
			</div>

			<div class="space-y-14 lg:space-y-20">
				<div class="feature-row">
					<div>
						<h3>Show the structure your team actually uses</h3>
						<p class="text-lg leading-relaxed text-[var(--text-secondary)]">Build the map around your Jira hierarchy, then add the fields and links that matter to the conversation. The result is a view of the product as your team understands it, not a fixed template.</p>
					</div>
					<div class="product-plate">
						<img src="/main/smhighlight2.png" width="2314" height="1604" alt="Advanced Story Map Overview" loading="lazy" decoding="async" class="product-frame"/>
					</div>
				</div>

				<div class="feature-row">
					<div>
						<h3>Change the view as the plan changes</h3>
						<p class="text-lg leading-relaxed text-[var(--text-secondary)]">A large product plan rarely stays tidy for long. Reorder issues, move them between levels, and adjust the information on each card while the underlying Jira work stays connected.</p>
						<p class="mt-5 leading-relaxed text-[var(--text-secondary)]">Useful when a discovery session changes the shape of an initiative, or a delivery team needs a closer view of the next few sprints.</p>
					</div>
					<div class="product-plate [--accent:#c4b5fd]">
						<img src="/main/smhighlight3.png" width="2314" height="1604" alt="Advanced Story Maps custom layout" loading="lazy" decoding="async" class="product-frame"/>
					</div>
				</div>

				<div class="feature-row">
					<div>
						<h3>See what a release can carry</h3>
						<p class="text-lg leading-relaxed text-[var(--text-secondary)]">Assign stories to releases and review them in the context of the wider map. You can see the intended outcome, the work underneath it, and the gaps that still need attention.</p>
						<p class="mt-5 leading-relaxed text-[var(--text-secondary)]">Before you commit, compare the planned slice with the people, dependencies, and other work already in the map.</p>
					</div>
					<div class="product-plate [--accent:#6ee7b7]">
						<img src="/main/smhighlight4.png" width="2314" height="1604" alt="Advanced Story Maps release planning" loading="lazy" decoding="async" class="product-frame"/>
					</div>
				</div>
			</div>
			<div class="mt-16 border-t border-[var(--border-subtle)] pt-10 text-center">
				<p class="lead mx-auto max-w-3xl">New to the app? The <a href="/docs/pro/features/using-the-app" class="inline-link">guide to using Advanced Story Maps</a> shows how to arrange issues, update estimates, and filter the board during planning.</p>
				<p class="lead mx-auto mt-4 max-w-3xl">Planning releases across projects? Read the <a href="/docs/pro/tutorials/multi-project-releases" class="inline-link">multi-project releases tutorial</a> or browse the <a href="/docs/pro/overview" class="inline-link">Advanced documentation</a>.</p>
			</div>
		</div>
	</section>
	</main>
</SiteShell>
