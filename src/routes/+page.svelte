<script lang="ts">
	// The bare domain: send visitors to their browser language, Dutch by default.
	import { onMount } from 'svelte';
	import { langs, type Lang } from '#lib/i18n.ts';
	import { site } from '#lib/content.ts';

	const names: Record<Lang, string> = { nl: 'Nederlands', en: 'English', fr: 'Français' };

	onMount(() => {
		const preferred = navigator.languages
			.map((l) => l.slice(0, 2).toLowerCase())
			.find((l): l is Lang => (langs as readonly string[]).includes(l));
		location.replace(`/${preferred ?? 'nl'}/`);
	});
</script>

<svelte:head>
	<title>{site.name}</title>
	<link rel="canonical" href="{site.url}/nl/" />
	<noscript><meta http-equiv="refresh" content="0; url=/nl/" /></noscript>
</svelte:head>

<main>
	<h1>{site.name}</h1>
	<p>
		{#each langs as l (l)}
			<a href="/{l}/" hreflang={l} lang={l}>{names[l]}</a>
		{/each}
	</p>
</main>

<style>
	main {
		min-height: 100vh;
		background: var(--cobalt);
		color: var(--yellow);
		display: grid;
		place-content: center;
		gap: 32px;
		padding: 32px;
	}
	h1 {
		font-family: var(--display);
		font-weight: 400;
		font-size: clamp(34px, 7vw, 96px);
		line-height: 0.95;
	}
	p {
		display: flex;
		flex-wrap: wrap;
		gap: 12px;
	}
	a {
		background: var(--white);
		color: var(--ink);
		font-weight: 700;
		padding: 10px 22px;
		border-radius: 99px;
		text-decoration: none;
	}
</style>
