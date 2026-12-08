<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head><title>{page.status}</title></svelte:head>

<main>
	<h1>{page.status}</h1>
	<p>Deze pagina bestaat niet. This page does not exist. Cette page n’existe pas.</p>
	<a class="btn" href="/">Dorien Schrijnemakers</a>
</main>

<style>
	main {
		min-height: 100vh;
		display: grid;
		place-content: center;
		justify-items: start;
		padding: 32px;
	}
	h1 {
		font-family: var(--display);
		font-weight: 800;
		letter-spacing: -0.035em;
		font-size: clamp(80px, 20vw, 220px);
		line-height: 0.9;
		color: var(--cobalt);
	}
</style>
