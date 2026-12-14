<script>
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import BookOpen from '@lucide/svelte/icons/book-open';
	import Box from '@lucide/svelte/icons/box';
	import Check from '@lucide/svelte/icons/check';
	import Layers from '@lucide/svelte/icons/layers';
	import Map from '@lucide/svelte/icons/map';
	import Users from '@lucide/svelte/icons/users';
	import SiteShell from '$lib/components/SiteShell.svelte';
	import StoryMapDemo from '$lib/components/StoryMapDemo.svelte';
	import PlanningExample from '$lib/components/PlanningExample.svelte';
	import { canonicalUrlFor } from '$lib/seo/canonical.js';
	import { softwareApplicationSchema } from '$lib/seo/schema.js';

	const APP_LINK = 'https://marketplace.atlassian.com/apps/1224357';
	const structuredData = [
		softwareApplicationSchema({
			name: 'Story Maps for Jira',
			description:
				'Turns a Jira backlog into a visual user story map for planning sprints and releases inside Jira.',
			url: canonicalUrlFor('/')
		})
	];

	const examples = [
		{
			view: 'hierarchy',
			title: 'Group stories under epics',
			text: 'Arrange epics in the order a customer encounters them. Under Checkout, see the stories for paying by card and applying a coupon.',
			href: '/docs/tutorials/working-with-the-map',
			link: 'Work with the map'
		},
		{
			view: 'sprint',
			title: 'Plan the next sprint',
			text: 'Drag “Pay by card” into Sprint 12. The sprint changes on the Jira issue, and the story stays under Checkout.',
			href: '/docs/tutorials/planning-sprints-and-releases',
			link: 'Plan sprints and releases'
		},
		{
			view: 'release',
			title: 'Decide what ships',
			text: '“Apply a coupon” can wait until a later sprint and still ship in Release 1.0. Its release lane sets the fix version in Jira.',
			href: '/docs/tutorials/planning-sprints-and-releases#plan-a-release',
			link: 'Set a fix version'
		}
	];

	const editions = [
		{
			name: 'Story Maps for Jira',
			icon: '/smFreeIcon.svg',
			description: 'Build a map from a Jira board and plan sprints and releases with your team.',
			features: ['Multiple maps per project', 'Epics and Jira issues', 'Sprint and release swimlanes', 'Configurable hierarchy and tree view'],
			href: '/free-app',
			link: 'Explore the core features'
		},
		{
			name: 'Advanced Story Maps for Jira',
			icon: '/smProIcon.svg',
			description: 'Add goals above epics and plan across teams with the fields your organization uses.',
			features: ['Everything in Story Maps for Jira', 'Custom-field swimlanes', 'Goals and iteration planning', 'PNG export and admin controls'],
			href: '/showcase/advanced',
			link: 'Explore advanced features'
		}
	];
</script>

{#snippet outlineCard(x, y)}
	<g transform="translate({x} {y})">
		<rect width="78" height="48" rx="4" fill="currentColor" fill-opacity=".16" />
		<path d="M11 13h52M11 21h33M24 35h16" stroke-width="3" stroke-linecap="round" />
		<rect x="10" y="31" width="8" height="8" rx="1" fill="currentColor" />
	</g>
{/snippet}

<SiteShell
	headTitle="User story mapping in Jira | Story Maps for Jira"
	description="Story Maps for Jira turns your Jira backlog into a visual user story map so teams can plan sprints and releases and keep work in Jira."
	jsonLd={structuredData}
>
	<main>
		<section aria-labelledby="hero-title" class="realigned-hero py-12 sm:pb-16 sm:pt-20">
			<div class="site-container">
				<div class="relative text-center">
					<svg aria-hidden="true" viewBox="0 0 1088 260" fill="none" stroke="currentColor" stroke-width="1.5" class="pointer-events-none absolute inset-x-0 top-0 -z-10 hidden w-full text-white/20 lg:block">
						<path d="M57 90v46a10 10 0 0 0 10 10h57a10 10 0 0 1 10 10v29M1000 72v27a10 10 0 0 1-10 10h-51a10 10 0 0 0-10 10v27m71-47v85a10 10 0 0 0 10 10h28" />
						{@render outlineCard(18, 42)}
						{@render outlineCard(95, 185)}
						{@render outlineCard(961, 24)}
						{@render outlineCard(890, 146)}
						<circle cx="1041" cy="194" r="4" fill="currentColor" />
					</svg>
					<h1 id="hero-title" class="hero-title mx-auto max-w-4xl">See your Jira backlog as a user story map.</h1>
					<p class="lead mx-auto mt-4 max-w-xl text-balance">
						Arrange issues along the user journey. Plan sprints and releases with your team without leaving Jira.
					</p>
					<div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
						<a href="/free-app" class="realigned-primary-button">
							<Map size={18} /> See Story Maps in action
						</a>
						<a href={APP_LINK} target="_blank" rel="noreferrer" data-umami-event="marketplace_click" data-umami-event-product="story_maps" data-umami-event-listing-id="1224357" data-umami-event-intent="trial" data-umami-event-source-page="/" data-umami-event-placement="homepage_hero" class="realigned-secondary-button">
							View on Atlassian Marketplace <ArrowUpRight size={18} />
						</a>
					</div>
				</div>

				<div class="mt-8"><StoryMapDemo /></div>
			</div>
		</section>

		<section aria-label="Product highlights" class="border-b border-sky-200 bg-sky-50 text-sky-950">
			<div class="site-container flex flex-wrap items-center gap-x-8 gap-y-3 py-4 text-sm font-medium">
				<span class="inline-flex items-center gap-2"><Box size={16} /> Built on Forge</span>
				<span class="inline-flex items-center gap-2"><Layers size={16} /> Multiple maps per project</span>
				<span class="inline-flex items-center gap-2 lg:ml-auto">
					<Users size={16} class="shrink-0" />
					<span>Installed on <strong>2,500+ Jira sites</strong></span>
				</span>
			</div>
		</section>

		<section class="site-section" aria-labelledby="examples-title">
			<div class="site-container">
				<h2 class="section-title max-w-3xl" id="examples-title">From the user journey to the next release</h2>
				<p class="lead mt-4 max-w-2xl">Follow two checkout stories through the map. Each card is a Jira issue, so your team sees the same plan on the map and on the board.</p>
				<div class="mt-10 grid gap-10 lg:grid-cols-3 lg:gap-6">
					{#each examples as example}
						<article class="grid items-center gap-6 sm:grid-cols-2 lg:flex lg:flex-col lg:items-stretch">
							<PlanningExample view={example.view} />
							<div class="flex flex-1 flex-col items-start">
								<h3 class="text-2xl font-bold tracking-tight">{example.title}</h3>
								<p class="mb-5 mt-3 flex-1 text-[var(--text-secondary)]">{example.text}</p>
								<a href={example.href} class="text-link">{example.link} <ArrowRight size={16} /></a>
							</div>
						</article>
					{/each}
				</div>
			</div>
		</section>

		<section aria-labelledby="choose-title" class="site-section border-y border-[var(--border-subtle)] bg-[var(--bg-surface-hover)]">
			<div class="site-container">
				<div class="mx-auto max-w-3xl text-center">
					<h2 id="choose-title" class="section-title">Which edition fits your team?</h2>
					<p class="lead mt-4">Both editions run inside Jira and write changes directly to your issues.</p>
				</div>
				<div class="mt-10 grid gap-6 lg:grid-cols-2">
					{#each editions as edition}
						<article class="realigned-card flex flex-col items-start p-6 sm:p-8">
							<div class="flex items-center gap-4">
								<img src={edition.icon} width="44" height="44" alt="" loading="lazy" />
								<h3 class="text-2xl font-bold tracking-tight">{edition.name}</h3>
							</div>
							<p class="mt-5 text-[var(--text-secondary)]">{edition.description}</p>
							<ul class="my-6 grid w-full flex-1 content-start gap-3 border-t border-[var(--border-subtle)] pt-6 text-sm">
								{#each edition.features as feature}
									<li class="flex items-center gap-3"><Check size={16} class="text-[var(--accent-cyan)]" />{feature}</li>
								{/each}
							</ul>
							<a href={edition.href} class="text-link">{edition.link} <ArrowRight size={16} /></a>
						</article>
					{/each}
				</div>
				<div class="mt-8 text-center">
					<a class="realigned-secondary-button" href="/download" data-umami-event="download_click" data-umami-event-destination="/download" data-umami-event-source-page="/" data-umami-event-placement="homepage_editions">
						Compare editions <ArrowRight size={18} />
					</a>
				</div>
			</div>
		</section>

		<section aria-labelledby="learn-title" class="site-section">
			<div class="site-container grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
				<div>
					<h2 id="learn-title" class="section-title">Learn more about story mapping in Jira</h2>
					<p class="lead mt-4">Set up your first map, plan sprints and releases, or read the best practices before you install.</p>
				</div>
				<ul class="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
					{#each [
						['Set up your first map', '/docs/getting-started'],
						['Work with the map', '/docs/tutorials/working-with-the-map'],
						['Plan sprints and releases', '/docs/tutorials/planning-sprints-and-releases'],
						['Story map vs journey map', '/docs/best-practices/storyvsjourneymap']
					] as [title, href]}
						<li><a class="text-link flex justify-between py-4 no-underline hover:underline" {href}>{title} <ArrowRight size={18} /></a></li>
					{/each}
				</ul>
			</div>
		</section>

		<section aria-labelledby="final-cta-title" class="realigned-hero py-16 sm:py-20">
			<div class="site-container text-center">
				<h2 id="final-cta-title" class="section-title">Open your backlog as a story map.</h2>
				<p class="lead mx-auto mt-4 max-w-2xl">Start with the issues on your Jira board and decide together what belongs in the next release.</p>
				<div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
					<a href="/free-app" class="realigned-primary-button"><Map size={18} /> See Story Maps in action</a>
					<a href="/docs" data-umami-event="docs_journey" data-umami-event-destination="/docs" data-umami-event-source-page="/" data-umami-event-placement="homepage_footer" class="realigned-secondary-button"><BookOpen size={18} /> Read the documentation</a>
				</div>
				<p class="mt-8 text-sm">Built by <a href="/about" class="font-semibold underline underline-offset-4">Realigned Technologies</a>, a Swiss software company.</p>
			</div>
		</section>
	</main>
</SiteShell>
