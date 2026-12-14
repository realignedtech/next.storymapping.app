<script>
	import SiteShell from '$lib/components/SiteShell.svelte';
	import PageHero from '$lib/components/PageHero.svelte';
	import { page } from '$app/stores';
	import { canonicalUrlFor, siteOrigin } from '$lib/seo/canonical.js';
	import { breadcrumbSchema, contactPageSchema } from '$lib/seo/schema.js';

	const SUPPORT_PORTAL = 'https://realignedtechnologies.atlassian.net/servicedesk/customer/portal/1';
	const LINKEDIN = 'https://www.linkedin.com/company/realigned-technologies-ltd/';
	const MARKETPLACE = 'https://marketplace.atlassian.com/apps/1224357';

	const channels = [
		{
			title: 'Support portal',
			description: 'For support, product questions, licensing, and vendor information for Story Maps for Jira and Advanced Story Maps for Jira.',
			href: SUPPORT_PORTAL,
			label: 'Open support portal',
			external: true,
			primary: true
		},
		{
			title: 'Email',
			description: 'For direct contact and general enquiries to Realigned Technologies.',
			href: 'mailto:info@realigned.io',
			label: 'info@realigned.io',
			external: false
		},
		{
			title: 'LinkedIn',
			description: 'Follow Realigned Technologies or reach out to us on LinkedIn.',
			href: LINKEDIN,
			label: 'Visit LinkedIn',
			external: true
		}
	];

	let canonicalUrl = $derived(canonicalUrlFor($page.url.pathname));
	let structuredData = $derived([
		contactPageSchema({
			name: 'Contact Realigned Technologies',
			description:
				'Contact options for Story Maps for Jira support, licensing, vendor information, and general enquiries to Realigned Technologies.',
			url: canonicalUrl
		}),
		breadcrumbSchema([
			{ name: 'Home', url: siteOrigin },
			{ name: 'Contact', url: canonicalUrl }
		])
	]);
</script>

<SiteShell
	headTitle="Contact Realigned Technologies | Story Maps for Jira"
	description="Contact Realigned Technologies for Story Maps for Jira support, licensing, vendor information, and general enquiries. Email, support portal, and LinkedIn."
	jsonLd={structuredData}
>
	<main class="bg-[var(--bg-base)] text-[var(--text-primary)]">
		<PageHero
			id="contact-title"
			eyebrow="Contact"
			title="Contact Realigned"
			description="Direct contact options for product support, licensing, vendor information, and general enquiries about Story Maps for Jira."
		/>

		<section aria-labelledby="channels-title" class="realigned-band site-section border-b border-[var(--border-subtle)]">
			<div class="site-container">
				<h2 id="channels-title" class="sr-only">Contact options</h2>
				<div class="grid gap-6 lg:grid-cols-3">
					{#each channels as channel}
						<article class="realigned-card flex h-full flex-col rounded-xl p-7">
							<h3 class="text-2xl font-bold tracking-tight">{channel.title}</h3>
							<p class="mt-3 flex-1 leading-7 text-[var(--text-secondary)]">{channel.description}</p>
							<a
								href={channel.href}
								class={channel.primary ? 'realigned-primary-button mt-6 w-fit' : 'realigned-secondary-button mt-6 w-fit'}
								target={channel.external ? '_blank' : undefined}
								rel={channel.external ? 'noreferrer' : undefined}
							>
								{channel.label}
							</a>
						</article>
					{/each}
				</div>
			</div>
		</section>

		<section aria-labelledby="support-tips-title" class="site-section">
			<div class="site-container">
				<div class="max-w-3xl">
					<p class="section-label">Support</p>
					<h2 id="support-tips-title" class="section-title mt-3">What to include when you contact support</h2>
					<p class="lead mt-4">Good context helps us reproduce the problem and answer on the first reply. Include:</p>
					<ul class="mt-5 grid list-disc gap-x-8 gap-y-3 pl-5 leading-7 text-[var(--text-secondary)] marker:text-[var(--accent-cyan)] sm:grid-cols-2">
						<li>the app edition and hosting type;</li>
						<li>the Jira project type and the page where the problem occurs;</li>
						<li>the steps you took and the result you expected;</li>
						<li>the exact error message, if one appears;</li>
						<li>a screenshot with sensitive issue data removed.</li>
					</ul>
					<p class="mt-5 leading-7 text-[var(--text-secondary)]">Do not send passwords, API tokens, or confidential issue descriptions. Installation, trials, licensing, and updates are handled by the Atlassian Marketplace, so those questions can also be raised on the app listing.</p>
				</div>
			</div>
		</section>

		<section aria-labelledby="details-title" class="site-section border-t border-[var(--border-subtle)] bg-[var(--bg-surface-hover)]">
			<div class="site-container grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-start">
				<div>
					<p class="section-label">Company</p>
					<h2 id="details-title" class="section-title mt-3">Realigned Technologies</h2>
					<p class="lead mt-4">
						A Swiss software company building focused apps for product and delivery teams worldwide.
					</p>
					<p class="mt-4 leading-7 text-[var(--text-secondary)]">
						For security and privacy questions, start with the <a class="inline-link" href="/trust">Trust Center</a>. To report a security concern, email <a class="inline-link" href="mailto:info@realigned.io">info@realigned.io</a>.
					</p>
					<p class="mt-4 leading-7 text-[var(--text-secondary)]">
						Looking for a different Realigned product? See all <a class="inline-link" href="https://realigned.io/contact?utm_source=storymapping_site" rel="noreferrer">contact options on realigned.io</a>.
					</p>
				</div>

				<div class="realigned-card rounded-xl p-7">
					<h3 class="text-2xl font-bold tracking-tight">Contact details</h3>
					<address class="mt-4 not-italic leading-7 text-[var(--text-secondary)]">
						<strong class="font-semibold text-[var(--text-primary)]">Realigned Technologies Ltd</strong><br />
						Suurstoffi 16<br />
						CH-6343 Rotkreuz<br />
						Switzerland
					</address>
					<dl class="mt-5 space-y-3 text-sm leading-6 text-[var(--text-secondary)]">
						<div>
							<dt class="font-semibold text-[var(--text-primary)]">Email</dt>
							<dd><a class="inline-link" href="mailto:info@realigned.io">info@realigned.io</a></dd>
						</div>
						<div>
							<dt class="font-semibold text-[var(--text-primary)]">Support</dt>
							<dd><a class="inline-link" href={SUPPORT_PORTAL} target="_blank" rel="noreferrer">Realigned support portal</a></dd>
						</div>
						<div>
							<dt class="font-semibold text-[var(--text-primary)]">Atlassian Marketplace</dt>
							<dd><a class="inline-link" href={MARKETPLACE} target="_blank" rel="noreferrer">Story Maps for Jira listing</a></dd>
						</div>
					</dl>
				</div>
			</div>
		</section>
	</main>
</SiteShell>
