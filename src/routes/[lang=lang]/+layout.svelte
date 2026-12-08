<script lang="ts">
	import { page } from '$app/state';
	import { langs, ui } from '#lib/i18n.ts';
	import { site } from '#lib/content.ts';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();

	const t = $derived(ui[data.lang]);
	// The current page without its language prefix, e.g. "/fotos/".
	const rest = $derived(page.url.pathname.replace(/^\/[a-z]{2}(?=\/|$)/, '') || '/');
	const home = $derived(`/${data.lang}/`);
</script>

<svelte:head>
	<meta name="description" content={t.description} />
	<link rel="canonical" href="{site.url}/{data.lang}{rest}" />
	{#each langs as l (l)}
		<link rel="alternate" hreflang={l} href="{site.url}/{l}{rest}" />
	{/each}
	<link rel="alternate" hreflang="x-default" href="{site.url}/nl{rest}" />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:type" content="website" />
	<meta property="og:description" content={t.description} />
	<meta property="og:locale" content={data.lang} />
</svelte:head>

<div class="wrap">
	<header>
		<a class="me" href={home}>{site.name}</a>
		<nav>
			<a href="{home}#showreel">{t.nav.showreel}</a>
			<a href="{home}#cv">{t.nav.cv}</a>
			<a href="{home}fotos/">{t.nav.photos}</a>
			<a href="{home}#contact">{t.nav.contact}</a>
		</nav>
		<div class="lang">
			{#each langs as l (l)}
				<a
					href="/{l}{rest}"
					hreflang={l}
					aria-current={l === data.lang ? 'true' : undefined}
					data-sveltekit-noscroll>{l.toUpperCase()}</a
				>
			{/each}
		</div>
	</header>

	<main>
		{@render children()}
	</main>

	<footer>
		<span>© {new Date().getFullYear()} {site.name}</span>
		{#if site.placeholder}<span>{t.placeholderNote}</span>{/if}
	</footer>
</div>

<style>
	header {
		display: flex;
		align-items: center;
		gap: 28px;
		padding: 22px 0;
		font-weight: 600;
	}
	header a {
		text-decoration: none;
	}
	nav {
		display: flex;
		gap: 24px;
		margin-left: auto;
	}
	nav a:hover {
		text-decoration: underline;
		text-decoration-thickness: 3px;
		text-underline-offset: 5px;
	}
	.lang {
		display: flex;
		border: 2px solid var(--ink);
		border-radius: 99px;
		overflow: hidden;
		font-size: 14px;
	}
	.lang a {
		padding: 4px 11px;
	}
	.lang a:focus-visible {
		outline-offset: -4px;
		outline-color: var(--yellow);
	}
	.lang [aria-current] {
		background: var(--ink);
		color: var(--white);
	}
	footer {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 8px 24px;
		padding: 28px 0 44px;
		font-size: 15px;
		opacity: 0.75;
	}
	@media (max-width: 820px) {
		header {
			flex-wrap: wrap;
			gap: 12px 20px;
		}
		.lang {
			margin-left: auto;
		}
		nav {
			order: 3;
			width: 100%;
			margin: 0;
			gap: 20px;
			font-size: 16px;
		}
	}
</style>
