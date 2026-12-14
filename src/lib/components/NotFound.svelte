<script>
	import PageHero from './PageHero.svelte';

	let { status = 404 } = $props();

	let title = $derived(status === 404 ? 'This page is off the map' : 'Something went wrong');
	let description = $derived(
		status === 404
			? 'The page you asked for could not be found. It may have been moved, renamed, or never existed.'
			: 'This page could not be loaded right now. Try again in a moment, or head back to a known page.'
	);

	const destinations = [
		{
			href: '/docs',
			title: 'Documentation',
			text: 'Set up Story Maps, plan sprints and releases, and work with the map.'
		},
		{
			href: '/free-app',
			title: 'Story Maps for Jira',
			text: 'The core story mapping experience for focused product teams.'
		},
		{
			href: '/showcase/advanced',
			title: 'Advanced Story Maps',
			text: 'Portfolio-grade planning for complex, multi-project environments.'
		},
		{
			href: '/blog',
			title: 'Articles',
			text: 'Guides and product updates from the team behind the app.'
		}
	];
</script>

<main class="bg-[var(--bg-base)] text-[var(--text-primary)]">
	<PageHero id="error-title" eyebrow="Error {status}" {title} {description}>
		<div class="flex flex-col justify-center gap-3 sm:flex-row">
			<a href="/" class="realigned-primary-button">Back to the homepage</a>
			<a href="/docs" class="realigned-secondary-button">Browse the documentation</a>
		</div>
	</PageHero>

	<section aria-labelledby="notfound-destinations" class="site-section realigned-band">
		<div class="site-container">
			<h2 id="notfound-destinations" class="section-title">Popular destinations</h2>
			<div class="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
				{#each destinations as destination}
					<a href={destination.href} class="realigned-card interactive-card flex h-full flex-col p-6">
						<h3 class="text-xl font-bold tracking-tight">{destination.title}</h3>
						<p class="mt-2 flex-1 text-sm leading-6 text-[var(--text-secondary)]">{destination.text}</p>
						<span class="text-link mt-4">Open <span aria-hidden="true">→</span></span>
					</a>
				{/each}
			</div>
		</div>
	</section>
</main>
