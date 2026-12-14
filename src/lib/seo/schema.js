import { siteOrigin } from './canonical.js';

// Organization and WebSite are emitted on every page by Header.svelte.
export const organizationSchema = {
	'@context': 'https://schema.org',
	'@type': 'Organization',
	'@id': `${siteOrigin}/#organization`,
	name: 'Realigned Technologies Ltd',
	alternateName: 'Realigned',
	url: 'https://realigned.io',
	logo: `${siteOrigin}/Realigned-ink.svg?v=2`,
	email: 'info@realigned.io',
	address: {
		'@type': 'PostalAddress',
		streetAddress: 'Suurstoffi 16',
		addressLocality: 'Rotkreuz',
		postalCode: '6343',
		addressCountry: 'CH'
	},
	sameAs: [
		'https://twitter.com/RealignedT',
		'https://www.linkedin.com/company/realigned-technologies-ltd/',
		// Atlassian Marketplace vendor profile both apps publish under (MA-98).
		'https://marketplace.atlassian.com/vendors/1213963'
	],
	contactPoint: [
		{
			'@type': 'ContactPoint',
			contactType: 'customer support',
			email: 'support@realigned.io',
			url: 'https://realignedtechnologies.atlassian.net/servicedesk/customer/portal/1',
			availableLanguage: ['en']
		}
	]
};

export const websiteSchema = {
	'@context': 'https://schema.org',
	'@type': 'WebSite',
	'@id': `${siteOrigin}/#website`,
	name: 'Story Maps for Jira',
	url: siteOrigin,
	inLanguage: 'en',
	publisher: { '@id': `${siteOrigin}/#organization` }
};

export function softwareApplicationSchema({
	name,
	description,
	url,
	applicationCategory = 'BusinessApplication',
	operatingSystem = 'Atlassian Jira Cloud'
}) {
	return {
		'@context': 'https://schema.org',
		'@type': 'SoftwareApplication',
		'@id': `${url}#app`,
		name,
		description,
		url,
		applicationCategory,
		operatingSystem,
		publisher: { '@id': `${siteOrigin}/#organization` }
	};
}

// Docs were republished on this site at the 2026-08 migration. dateModified is
// the page's real last change (src/lib/seo/lastmod.json, from the sitemap
// generator), never earlier than datePublished.
export function techArticleSchema({
	headline,
	description,
	url,
	keywords,
	product,
	datePublished = '2026-08-24T00:00:00.000Z',
	dateModified
}) {
	const modified =
		dateModified && new Date(dateModified) > new Date(datePublished) ? dateModified : datePublished;
	return {
		'@context': 'https://schema.org',
		'@type': 'TechArticle',
		name: product ? `${headline} (${product})` : headline,
		headline,
		description,
		url,
		datePublished,
		dateModified: modified,
		image: [`${siteOrigin}/realignedOG.png`],
		inLanguage: 'en',
		...(keywords ? { keywords } : {}),
		isPartOf: { '@id': `${siteOrigin}/#website` },
		author: { '@id': `${siteOrigin}/#organization` },
		publisher: { '@id': `${siteOrigin}/#organization` }
	};
}

export function articleSchema({ headline, description, url, datePublished, dateModified, image, author }) {
	return {
		'@context': 'https://schema.org',
		// The blog's guides and release walkthroughs are technical posts.
		'@type': ['BlogPosting', 'TechArticle'],
		headline,
		description,
		url,
		mainEntityOfPage: { '@type': 'WebPage', '@id': url },
		datePublished,
		dateModified: dateModified || datePublished,
		...(image ? { image: [image] } : {}),
		inLanguage: 'en',
		author: author ? personSchema({ name: author }) : { '@id': `${siteOrigin}/#organization` },
		publisher: { '@id': `${siteOrigin}/#organization` }
	};
}

export function breadcrumbSchema(items) {
	return {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: items.map((item, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			name: item.name,
			item: item.url
		}))
	};
}

export function videoObjectSchema({ name, description, thumbnailUrl, contentUrl, uploadDate, duration }) {
	return {
		'@context': 'https://schema.org',
		'@type': 'VideoObject',
		name,
		description,
		thumbnailUrl,
		contentUrl,
		uploadDate,
		...(duration ? { duration } : {}),
		publisher: { '@id': `${siteOrigin}/#organization` }
	};
}

export function faqSchema(items) {
	return {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: items.map(({ question, answer }) => ({
			'@type': 'Question',
			name: question,
			acceptedAnswer: { '@type': 'Answer', text: answer }
		}))
	};
}

export function personSchema({ name, jobTitle, url, description }) {
	return {
		'@context': 'https://schema.org',
		'@type': 'Person',
		'@id': `${siteOrigin}/about#${name.toLowerCase().replace(/\s+/g, '-')}`,
		name,
		...(jobTitle ? { jobTitle } : {}),
		...(url ? { url } : {}),
		...(description ? { description } : {}),
		worksFor: { '@id': `${siteOrigin}/#organization` }
	};
}

export function aboutPageSchema({ name, description, url }) {
	return {
		'@context': 'https://schema.org',
		'@type': 'AboutPage',
		name,
		description,
		url,
		inLanguage: 'en',
		isPartOf: { '@id': `${siteOrigin}/#website` },
		about: { '@id': `${siteOrigin}/#organization` }
	};
}

export function contactPageSchema({ name, description, url }) {
	return {
		'@context': 'https://schema.org',
		'@type': 'ContactPage',
		name,
		description,
		url,
		inLanguage: 'en',
		isPartOf: { '@id': `${siteOrigin}/#website` },
		about: { '@id': `${siteOrigin}/#organization` }
	};
}
