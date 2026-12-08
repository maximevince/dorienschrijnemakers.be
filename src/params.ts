import { defineParams } from '@sveltejs/kit/params';
import { langs, type Lang } from '#lib/i18n.ts';

export const params = defineParams({
	lang: (param) => ((langs as readonly string[]).includes(param) ? (param as Lang) : undefined)
});
