<script>
	import { formatDate } from '$lib/seo/date.js';

	let { modified, onheadingschange = () => {}, children } = $props();

	let contentElement = $state();
	let expandedImage = $state(null);

	$effect(() => {
		if (!contentElement) return;

		const collectHeadings = () => {
			const headings = [...contentElement.querySelectorAll('h2[id], h3[id]')].map((heading) => ({
				id: heading.id,
				text: heading.textContent?.trim() || '',
				level: Number(heading.tagName.slice(1))
			}));
			onheadingschange(headings);
		};

		collectHeadings();
		const observer = new MutationObserver(collectHeadings);
		observer.observe(contentElement, { childList: true, subtree: true });
		contentElement.addEventListener('click', handleContentClick);
		return () => {
			observer.disconnect();
			contentElement.removeEventListener('click', handleContentClick);
		};
	});

	function handleContentClick(event) {
		const image = event.target.closest('img');
		if (image && contentElement?.contains(image)) expandedImage = image.src;
	}

	function closeModal() {
		expandedImage = null;
	}
</script>

{#if expandedImage}
	<div class="image-overlay" role="dialog" tabindex="-1" aria-label="Expanded documentation image" onclick={closeModal} onkeydown={(event) => event.key === 'Escape' && closeModal()}>
		<img src={expandedImage} alt="" />
	</div>
{/if}

<article class="reading-panel realigned-card" aria-labelledby="docs-title">
	<div bind:this={contentElement} class="prose site-prose prose-img:cursor-zoom-in">
		{@render children()}
	</div>
	<p class="mt-8 border-t border-[var(--border-subtle)] pt-4 text-sm text-[var(--text-muted)]">
		Last updated <time datetime={modified}>{formatDate(modified)}</time>
	</p>
</article>
