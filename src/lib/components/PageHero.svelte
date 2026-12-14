<script>
	let {
		id = undefined,
		eyebrow = '',
		title = '',
		description = '',
		iconSrc = '',
		iconAlt = '',
		size = 'default',
		label,
		metadata,
		heading,
		children
	} = $props();

	const spacing = {
		default: 'py-16 sm:py-20',
		compact: 'py-12 sm:py-16',
		reading: 'py-8 sm:py-10'
	};
</script>

<section aria-labelledby={id} class="realigned-hero {spacing[size]}">
	<div class="site-container text-center">
		{#if label || eyebrow}
			<p class="mb-3 flex items-center justify-center gap-2 text-sm font-medium">
				{#if label}{@render label()}{:else}{eyebrow}{/if}
			</p>
		{/if}

		<div class="flex flex-col items-center justify-center gap-5 sm:flex-row">
			{#if iconSrc}<img src={iconSrc} width="64" height="64" alt={iconAlt} class="h-16 w-16" />{/if}
			<h1 {id} class="max-w-4xl [overflow-wrap:anywhere] {size === 'reading' ? 'section-title' : 'page-title'}">
				{#if heading}{@render heading()}{:else}{title}{/if}
			</h1>
		</div>

		{#if description}
			<p class="lead mx-auto mt-4 max-w-2xl text-balance">{description}</p>
		{/if}

		{#if metadata}<p class="mt-4 text-sm">{@render metadata()}</p>{/if}
		{#if children}<div class="mt-8">{@render children()}</div>{/if}
	</div>
</section>
