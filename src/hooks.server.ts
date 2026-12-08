import type { Handle } from '@sveltejs/kit/hooks';

// Sets <html lang> per language while prerendering.
export const handle: Handle = ({ event, resolve }) =>
	resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', event.params.lang ?? 'nl')
	});
