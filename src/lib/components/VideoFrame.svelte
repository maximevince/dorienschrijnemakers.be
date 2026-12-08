<script lang="ts">
	// Loads the Vimeo or YouTube player only after a click, so nothing is fetched from them before that.
	let {
		title,
		duration,
		provider,
		id,
		poster,
		playLabel,
		soonLabel,
		big = false
	}: {
		title: string;
		duration: string;
		provider: 'vimeo' | 'youtube';
		id: string;
		poster?: string;
		playLabel: string;
		soonLabel: string;
		big?: boolean;
	} = $props();

	let playing = $state(false);

	const embed = $derived(
		provider === 'vimeo'
			? `https://player.vimeo.com/video/${id}?autoplay=1&dnt=1`
			: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`
	);
</script>

<div class="video" class:big>
	{#if playing}
		<iframe
			src={embed}
			{title}
			allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
			allowfullscreen
		></iframe>
	{:else}
		{#if poster}<img src={poster} alt="" />{/if}
		{#if id}
			<button class="play" aria-label="{playLabel}: {title}" onclick={() => (playing = true)}></button>
		{:else}
			<span class="play off" aria-hidden="true"></span>
		{/if}
		<p class="caption">
			<strong>{title}</strong>
			<span>{id ? duration : soonLabel}</span>
		</p>
	{/if}
</div>

<style>
	.video {
		aspect-ratio: 16 / 9;
		border-radius: var(--radius);
		background: var(--pink);
		display: grid;
		place-items: center;
		position: relative;
		overflow: hidden;
	}
	.video.big {
		background: var(--green);
	}
	iframe,
	img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		border: 0;
		object-fit: cover;
	}
	.play {
		position: relative;
		width: 72px;
		height: 72px;
		border-radius: 50%;
		border: 0;
		background: var(--yellow);
		cursor: pointer;
		display: grid;
		place-items: center;
		transition: transform 0.15s;
	}
	.play.off {
		cursor: default;
		opacity: 0.35;
	}
	.play:not(.off):hover {
		transform: scale(1.08);
	}
	.play::after {
		content: '';
		border-left: 20px solid var(--ink);
		border-top: 13px solid transparent;
		border-bottom: 13px solid transparent;
		margin-left: 6px;
	}
	.caption {
		position: absolute;
		left: 16px;
		bottom: 16px;
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
		font-size: 15px;
	}
	.caption > * {
		background: var(--white);
		color: var(--ink);
		padding: 4px 14px;
		border-radius: 99px;
	}
	@media (min-width: 821px) {
		.big .play {
			width: 120px;
			height: 120px;
		}
		.big .play::after {
			border-left-width: 34px;
			border-top-width: 21px;
			border-bottom-width: 21px;
			margin-left: 9px;
		}
		.big .caption {
			left: 28px;
			bottom: 24px;
			font-size: 17px;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.play {
			transition: none;
		}
		.play:not(.off):hover {
			transform: none;
		}
	}
</style>
