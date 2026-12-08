<script lang="ts">
	import Picture from '#lib/components/Picture.svelte';
	import VideoFrame from '#lib/components/VideoFrame.svelte';
	import { credits, photos, site, videos } from '#lib/content.ts';
	import { tr, ui, type Category } from '#lib/i18n.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const lang = $derived(data.lang);
	const t = $derived(ui[lang]);

	const categories: Category[] = ['theater', 'tv', 'reclame', 'stem'];
	// Colour classes instead of category names: ad blockers hide elements with class "reclame".
	const colour: Record<Category, string> = {
		theater: 'c-yellow',
		tv: 'c-green',
		reclame: 'c-pink',
		stem: 'c-ink'
	};
	let filter = $state<Category | 'all'>('all');
	// Per category the list keeps its order; "all" mixes the categories, newest first.
	const byYear = credits.toSorted((a, b) => parseInt(b.year) - parseInt(a.year));
	const shown = $derived(filter === 'all' ? byYear : credits.filter((c) => c.category === filter));

	const [reel, ...clips] = videos;
	const socials = site.socials.filter((s) => s.url);
	const tones = ['pink', 'yellow', 'blue'] as const;
</script>

<svelte:head>
	<title>{site.name}, {t.sticker.join(' ').toLowerCase()}</title>
	<meta property="og:title" content={site.name} />
</svelte:head>

<div class="hero">
	<div class="name">
		<h1>Dorien <span>Schrijnemakers</span></h1>
		<p>{t.tagline}</p>
	</div>
	<div class="portrait">
		<div class="sticker">{t.sticker[0]}<br />{t.sticker[1]}</div>
		<div class="arch"><Picture src={photos[0].src} alt={site.name} eager crop={photos[0].heroCrop} /></div>
	</div>
</div>

<div class="tiles">
	{#each categories as c (c)}
		<a class="tile {colour[c]}" href="#cv" onclick={() => (filter = c)}>
			<b>{t.categories[c]}</b>
			<span>{t.categoryLinks[c]}</span>
		</a>
	{/each}
</div>

<section class="section" id="showreel">
	<h2>{t.nav.showreel}</h2>
	<VideoFrame
		big
		title={tr(reel.title, lang)}
		duration={reel.duration}
		provider={reel.provider}
		id={reel.id}
		poster={reel.poster}
		playLabel={t.play}
		soonLabel={t.videoSoon}
	/>
	{#if reel.note}<p class="note">{tr(reel.note, lang)}</p>{/if}
	{#if clips.length}
		<div class="clips">
			{#each clips as clip (clip)}
				<VideoFrame
					title={tr(clip.title, lang)}
					duration={clip.duration}
					provider={clip.provider}
					id={clip.id}
					poster={clip.poster}
					playLabel={t.play}
					soonLabel={t.videoSoon}
				/>
			{/each}
		</div>
	{/if}
</section>

<section class="section" id="cv">
	<h2>{t.nav.cv}</h2>
	<p class="note facts">{site.facts[lang]}</p>
	<div class="filters">
		<button aria-pressed={filter === 'all'} onclick={() => (filter = 'all')}>{t.all}</button>
		{#each categories as c (c)}
			<button aria-pressed={filter === c} onclick={() => (filter = c)}>{t.categories[c]}</button>
		{/each}
	</div>
	<ul class="cv">
		{#each shown as credit (credit)}
			<li>
				<span class="year">{credit.year}</span>
				<div>
					<strong>{tr(credit.title, lang)}</strong>
					<span>{tr(credit.role, lang)}, {credit.company}</span>
					{#if credit.director}
						<small>{t.director[credit.category]}: {tr(credit.director, lang)}</small>
					{/if}
				</div>
				<span class="tag {colour[credit.category]}">{t.categories[credit.category]}</span>
			</li>
		{/each}
	</ul>
	{#if site.cvPdf}
		<a class="btn" href={site.cvPdf} download>{t.cvDownload}</a>
	{/if}
</section>

<section class="section" id="fotos">
	<h2>{t.nav.photos}</h2>
	<div class="photos">
		{#each photos.slice(0, 2) as photo, i (photo)}
			<a href="/{lang}/fotos/" aria-label={t.photosAll}>
				<Picture src={photo.src} alt={tr(photo.caption, lang)} tone={tones[i % 3]} />
			</a>
		{/each}
		<a class="more" href="/{lang}/fotos/">{t.photosAll}</a>
	</div>
</section>

<section class="contact" id="contact">
	<h2>{t.contactTitle}</h2>
	<a class="mail" href="mailto:{site.email}">{site.email}</a>
	{#if socials.length}
		<div class="socials">
			{#each socials as s (s.name)}
				<a href={s.url} rel="me noopener">{s.name}</a>
			{/each}
		</div>
	{/if}
</section>

<style>
	.hero {
		display: grid;
		grid-template-columns: 1.25fr 1fr;
		margin-top: 8px;
	}
	.name {
		color: var(--cobalt);
		padding: 32px 32px 32px 0;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		/* The name is sized from this column's width so the surname always fits on one line. */
		container-type: inline-size;
	}
	h1 {
		font-family: var(--display);
		font-weight: 800;
		letter-spacing: -0.035em;
		font-size: min(12.2cqi, 104px);
		line-height: 0.95;
	}
	h1 span {
		display: block;
		color: var(--ink);
		white-space: nowrap;
	}
	.name p {
		color: var(--ink);
		font-size: 22px;
		font-weight: 600;
		max-width: 26ch;
		margin-top: 36px;
	}
	.portrait {
		background: var(--pink);
		position: relative;
		border-radius: var(--radius);
		display: flex;
		align-items: flex-end;
		justify-content: center;
		padding: 44px 44px 0;
	}
	.arch {
		width: 100%;
		max-width: 380px;
		aspect-ratio: 3 / 4;
		border-radius: 999px 999px 0 0;
		overflow: hidden;
	}
	.sticker {
		position: absolute;
		left: -62px;
		top: 56px;
		width: 148px;
		height: 148px;
		border-radius: 50%;
		background: var(--yellow);
		display: grid;
		place-items: center;
		align-content: center;
		text-align: center;
		font-weight: 700;
		font-size: 17px;
		line-height: 1.15;
		transform: rotate(-12deg);
		padding: 16px;
	}

	.tiles {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 16px;
		margin-top: 40px;
	}
	.tile {
		border-top: 5px solid var(--ink);
		padding-top: 16px;
		min-height: 96px;
		display: flex;
		flex-direction: column;
		gap: 12px;
		text-decoration: none;
	}
	.tile:hover {
		text-decoration: underline;
		text-underline-offset: 4px;
	}
	.tile b {
		font-family: var(--display);
		font-weight: 800;
		letter-spacing: -0.035em;
		font-size: clamp(17px, 2vw, 28px);
		line-height: 1;
	}
	.tile span {
		font-weight: 600;
	}
	.tile.c-yellow {
		border-color: var(--yellow);
	}
	.tile.c-green {
		border-color: var(--green);
	}
	.tile.c-pink {
		border-color: var(--rose);
	}
	.tile.c-ink {
		border-color: var(--cobalt);
	}

	.clips {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 16px;
		margin-top: 16px;
	}

	.filters {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		margin-bottom: 24px;
	}
	.filters button {
		font: inherit;
		font-weight: 700;
		font-size: 16px;
		padding: 8px 18px;
		border: 2px solid var(--ink);
		border-radius: 99px;
		background: none;
		color: var(--ink);
		cursor: pointer;
	}
	.filters [aria-pressed='true'] {
		background: var(--ink);
		color: var(--white);
	}
	.cv {
		list-style: none;
		padding: 0;
	}
	.cv li {
		display: grid;
		grid-template-columns: 170px 1fr auto;
		gap: 24px;
		align-items: center;
		padding: 18px 0;
		border-bottom: 1px solid var(--ink);
	}
	.cv li:first-child {
		border-top: 1px solid var(--ink);
	}
	.year {
		font-family: var(--display);
		font-weight: 800;
		letter-spacing: -0.035em;
		font-size: 22px;
		color: var(--cobalt);
	}
	.cv strong {
		font-size: 22px;
		display: block;
	}
	.cv div span,
	.cv small {
		display: block;
	}
	.cv small {
		font-size: 15px;
		opacity: 0.75;
	}
	.note {
		margin-top: 16px;
		max-width: 60ch;
	}
	.facts {
		margin: -8px 0 24px;
		font-weight: 600;
	}
	.tag {
		font-weight: 700;
		font-size: 14px;
		padding: 5px 14px;
		border-radius: 99px;
	}
	.tag.c-yellow {
		background: var(--yellow);
	}
	.tag.c-green {
		background: var(--green);
		color: var(--white);
	}
	.tag.c-pink {
		background: var(--rose);
	}
	.tag.c-ink {
		background: var(--cobalt);
		color: var(--white);
	}

	.photos {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 16px;
	}
	.photos a {
		display: block;
		aspect-ratio: 4 / 5;
		border-radius: var(--radius);
		overflow: hidden;
	}
	.photos .more {
		background: var(--cobalt);
		color: var(--yellow);
		padding: 26px;
		display: flex;
		align-items: flex-end;
		font-family: var(--display);
		font-weight: 800;
		letter-spacing: -0.035em;
		font-size: clamp(16px, 2.7vw, 40px);
		line-height: 1;
		text-decoration: none;
	}
	.photos .more:hover {
		background: var(--ink);
	}

	.contact {
		margin-top: 80px;
		border-top: 5px solid var(--yellow);
		padding: 48px 0 24px;
		scroll-margin-top: 8px;
	}
	.contact h2 {
		color: var(--ink);
	}
	.mail {
		font-family: var(--display);
		font-weight: 800;
		letter-spacing: -0.035em;
		font-size: clamp(12px, 3.6vw, 52px);
		overflow-wrap: anywhere;
		text-decoration-thickness: 0.09em;
		text-underline-offset: 0.16em;
	}
	.socials {
		margin-top: 28px;
		display: flex;
		gap: 12px;
		flex-wrap: wrap;
	}
	.socials a {
		background: var(--ink);
		color: var(--white);
		padding: 10px 22px;
		border-radius: 99px;
		text-decoration: none;
		font-weight: 600;
	}

	@media (max-width: 820px) {
		.hero {
			grid-template-columns: 1fr;
			min-height: 0;
		}
		.name {
			padding: 16px 0 72px;
		}
		.portrait {
			padding: 56px 32px 0;
		}
		.sticker {
			left: 12px;
			top: -40px;
			width: 116px;
			height: 116px;
			font-size: 14px;
		}
		.tiles {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 12px;
		}
		.tile {
			min-height: 84px;
		}
		.clips {
			grid-template-columns: 1fr;
		}
		.cv li {
			grid-template-columns: 1fr;
			gap: 2px;
			padding: 14px 0;
		}
		.year {
			font-size: 16px;
		}
		.cv strong {
			font-size: 20px;
		}
		.photos .more {
			padding: 14px;
		}
		.tag {
			display: none;
		}
		.photos {
			gap: 10px;
		}
		.photos a {
			border-radius: 16px;
		}
		.contact {
			margin-top: 64px;
			padding: 36px 0 8px;
		}
	}
</style>
