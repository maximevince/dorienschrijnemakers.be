<script lang="ts">
	// A photo that fills its parent, or a silhouette placeholder while there is no file yet.
	let {
		src,
		alt,
		tone = 'pink',
		eager = false,
		crop
	}: {
		src: string;
		alt: string;
		tone?: 'pink' | 'yellow' | 'blue';
		eager?: boolean;
		/** Optional framing: which part stays in view, and a zoom around a fixed point. */
		crop?: { position?: string; zoom?: number; origin?: string };
	} = $props();
</script>

{#if src}
	<img
		{src}
		{alt}
		loading={eager ? 'eager' : 'lazy'}
		style:object-position={crop?.position}
		style:transform={crop?.zoom ? `scale(${crop.zoom})` : undefined}
		style:transform-origin={crop?.origin}
	/>
{:else}
	<div class="ph {tone}" role="img" aria-label={alt}>
		<svg viewBox="0 0 100 125" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
			<circle cx="50" cy="52" r="20" />
			<ellipse cx="50" cy="130" rx="42" ry="46" />
		</svg>
	</div>
{/if}

<style>
	img,
	.ph,
	svg {
		display: block;
		width: 100%;
		height: 100%;
	}
	img {
		object-fit: cover;
		object-position: center 25%;
	}
	.pink {
		background: #f3c7d3;
		fill: #d98fa8;
	}
	.yellow {
		background: #ffe58a;
		fill: #e0b426;
	}
	.blue {
		background: #b9c0f5;
		fill: #7f8ae6;
	}
</style>
