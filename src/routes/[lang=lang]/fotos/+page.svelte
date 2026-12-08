<script lang="ts">
	import Picture from '#lib/components/Picture.svelte';
	import { photos, site } from '#lib/content.ts';
	import { tr, ui } from '#lib/i18n.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const lang = $derived(data.lang);
	const t = $derived(ui[lang]);
	const tones = ['pink', 'yellow', 'blue'] as const;
</script>

<svelte:head>
	<title>{t.nav.photos}, {site.name}</title>
	<meta property="og:title" content="{t.nav.photos}, {site.name}" />
</svelte:head>

<section class="section top">
	<h1>{t.nav.photos}</h1>
	<p class="intro">{t.photosIntro}</p>

	<div class="grid">
		{#each photos as photo, i (photo)}
			<figure>
				<div class="frame" style:aspect-ratio="{photo.width} / {photo.height}">
					<Picture src={photo.src} alt={tr(photo.caption, lang)} tone={tones[i % 3]} />
				</div>
				<figcaption>
					<span>
						<strong>{tr(photo.caption, lang)}</strong>
						{#if photo.credit}<small>{t.photoBy} {photo.credit}</small>{/if}
					</span>
					{#if photo.src}<a href={photo.src} download>{t.download}</a>{/if}
				</figcaption>
			</figure>
		{/each}
	</div>

	<a class="btn" href="/{lang}/">{t.home}</a>
</section>

<style>
	.top {
		padding-top: 40px;
	}
	h1 {
		font-family: var(--display);
		font-weight: 800;
		letter-spacing: -0.035em;
		font-size: clamp(48px, 9vw, 128px);
		line-height: 0.9;
		color: var(--cobalt);
	}
	.intro {
		margin: 20px 0 36px;
		font-size: 22px;
		font-weight: 600;
		max-width: 32ch;
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 28px 16px;
		align-items: start;
	}
	.frame {
		border-radius: var(--radius);
		overflow: hidden;
	}
	figcaption {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 12px;
		margin-top: 10px;
		font-size: 16px;
	}
	small {
		display: block;
		font-size: 14px;
		opacity: 0.75;
	}
	figcaption a {
		font-weight: 700;
		text-underline-offset: 4px;
	}
	@media (max-width: 820px) {
		.grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 20px 10px;
		}
		.frame {
			border-radius: 16px;
		}
	}
</style>
