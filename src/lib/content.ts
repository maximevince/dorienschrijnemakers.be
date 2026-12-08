// All content of the site lives here. Edit this file to add credits, videos and photos.
// A text is either a plain string (same in every language) or { nl, en, fr }.
import type { Category, L10n } from './i18n.ts';

export const site = {
	name: 'Dorien Schrijnemakers',
	url: 'https://dorienschrijnemakers.be',
	// Temporary, until the address on the own domain exists.
	email: 'dorien.schrijnemakers@gmail.com',
	// While true the pages carry "noindex" and the footer says the content is provisional.
	placeholder: false,
	// Put the file in static/ and set e.g. '/cv-dorien-schrijnemakers.pdf'. Hidden while null.
	cvPdf: null as string | null,
	// Entries without url are hidden.
	socials: [
		{ name: 'Instagram', url: 'https://www.instagram.com/dorienschrijnemakers/' },
		{ name: 'Vimeo', url: 'https://vimeo.com/user117981737' }
	],
	// Shown under the cv heading, for casting.
	facts: {
		nl: '1,71 m, blond haar, blauwgroene ogen.',
		en: '1.71 m (5 ft 7), blonde hair, blue-green eyes.',
		fr: '1,71 m, cheveux blonds, yeux bleu-vert.'
	} as L10n
};

export interface Video {
	title: string | L10n;
	duration: string;
	provider: 'vimeo' | 'youtube';
	/** The number in a Vimeo link, or the part after "v=" in a YouTube link. Empty shows "video coming soon". */
	id: string;
	/** Still shown before playing, a path under static/. */
	poster?: string;
	note?: string | L10n;
}

// The first video is the big one.
export const videos: Video[] = [
	{
		title: 'Showreel',
		duration: '2:30',
		provider: 'vimeo',
		id: '430465501',
		poster: '/video/showreel.jpg',
		note: {
			nl: 'Met fragmenten uit Familie (tv), Dag Allemaal (reclame), Is dit nu later? (theater) en My new philosophy (muziektheater).',
			en: 'With clips from Familie (television), Dag Allemaal (commercial), Is dit nu later? (theatre) and My new philosophy (musical theatre).',
			fr: 'Avec des extraits de Familie (télévision), Dag Allemaal (publicité), Is dit nu later? (théâtre) et My new philosophy (théâtre musical).'
		}
	}
];

export interface Credit {
	category: Category;
	/** As shown, e.g. '2025' or '2020–2023'. Sorting uses the first year. */
	year: string;
	title: string | L10n;
	role: string | L10n;
	company: string;
	director?: string | L10n;
}

const season = (show: string, n: number): L10n => ({
	nl: `${show}, seizoen ${n}`,
	en: `${show}, season ${n}`,
	fr: `${show}, saison ${n}`
});
const lead: L10n = { nl: 'Hoofdrol', en: 'Lead', fr: 'Rôle principal' };

const credit = (
	category: Category,
	year: string,
	title: string | L10n,
	role: string | L10n,
	company: string,
	director?: string | L10n
): Credit => ({ category, year, title, role, company, director });

// Newest first within each category.
export const credits: Credit[] = [
	credit('theater', '2025', 'Een Rits Te Ver', 'Lies Vermeulen', 'Het Farcetheater', 'Chris Van Espen'),
	credit('theater', '2025', 'Annie', 'Grace Farrell', 'DEC Dansstudio', 'Joerie Zelck'),
	credit('theater', '2023', 'Heksje Mimi', 'Heksje Mimi', 'Arto Entertainment', 'Tom Dewulf'),
	credit('theater', '2023', 'Dat Heet Dan Gelukkig Zijn', 'Ann Christy', 'DEC Dansstudio', 'Joerie Zelck'),
	credit('theater', '2023', 'Galerie Roxy', 'Dorien', 'Roxy Theaterproducties', 'Yves Caspar'),
	credit('theater', '2020–2023', 'Ik ben Rikki', 'Anni', 'Arto Entertainment', 'Tom Dewulf'),
	credit('theater', '2020', 'De Serviceflat', 'Conny', 'Het PretHuis', 'Jeroen Maes'),
	credit('theater', '2019', 'Vallende sterren', 'Sandra', 'Roxy Theaterproducties', 'Yves Caspar'),
	credit('theater', '2019', 'De Spiekpietjes', 'Pietje', 'VZW Weerwolf', 'Jolijn Antonissen & Tom Dewulf'),
	credit(
		'theater',
		'2018–2019',
		'Een inspecteur belt aan',
		{ nl: 'Edna en Eva Smith', en: 'Edna and Eva Smith', fr: 'Edna et Eva Smith' },
		'Loge Tien Theaterproducties',
		'Bruno Van Heystraeten'
	),
	credit('theater', '2018', 'Bedankt Lieve Ouders', 'Sue Ellen', 'Roxy Theaterproducties', 'Yves Caspar'),
	credit('theater', '2018', 'Bloedbroeders', 'Linda', 'Roxy Theaterproducties', 'Yves Caspar'),
	credit(
		'theater',
		'2016–2017',
		'De Collega’s',
		'Esmeralda Van Renterghem',
		'Loge Tien Theaterproducties',
		'Bruno Van Heystraeten'
	),
	credit(
		'theater',
		'2016',
		'The Elephant Man',
		{ nl: 'Prinses Alexandra', en: 'Princess Alexandra', fr: 'Princesse Alexandra' },
		'Loge Tien Theaterproducties',
		'Bruno Van Heystraeten'
	),
	credit('theater', '2016', 'Spookverhalen', 'Linda', 'Loge Tien Theaterproducties', 'Bruno Van Heystraeten'),
	credit(
		'theater',
		'2015–2016',
		'Cinderella. A Fairly True Story',
		{ nl: 'Stiefzus Grimella', en: 'Stepsister Grimella', fr: 'Demi-sœur Grimella' },
		'Music Hall',
		'Karina Mertens'
	),
	credit('theater', '2015', 'Ons Kent Ons', 'Fieke', 'Loge Tien Theaterproducties', 'Bruno Van Heystraeten'),
	credit(
		'theater',
		'2013–2014',
		'Assepoester. Het Tamelijk Ware Verhaal',
		'Ensemble',
		'Musical Van Vlaanderen',
		'Stany Crets'
	),

	credit('tv', '2025', season('Familie', 35), 'Sarah Denulf', 'Banijay Belgium', 'Tim Berckmoes & Mathijs Dekyvere'),
	credit('tv', '2025', season('3FF', 3), 'Flo', 'Warner Bros Belgium', 'Mathijs Dekyvere'),
	credit('tv', '2023', 'De Buurtpolitie', 'Alice De Swaef', 'Banijay Belgium', 'Niel Van den Eede'),
	credit('tv', '2023', season('3FF', 1), 'Flo', 'Warner Bros Belgium', 'Maris De Smedt'),
	credit(
		'tv',
		'2020',
		season('Familie', 30),
		{ nl: 'Agente', en: 'Police officer', fr: 'Agente de police' },
		'Zodiak Belgium',
		'JP Van Steertegem'
	),
	credit('tv', '2018', season('Familie', 28), 'Alice', 'Zodiak Belgium', 'Johan Thiels'),
	credit('tv', '2016', season('Familie', 26), 'Nele Hendrickx', 'TvBastards', 'Frank Tulkens'),
	credit('tv', '2016', season('De Kotmadam', 23), 'Dorien Droeven', 'RV Productions', 'Jos Van Geel'),

	credit('reclame', '2020–2023', 'Lenor', lead, 'Colonel', 'Giles Ripley'),
	credit(
		'reclame',
		'2019',
		'Pearle',
		{ nl: 'Jonge vrouw', en: 'Young woman', fr: 'Jeune femme' },
		'Wenneker',
		'Benny Vandendriessche'
	),
	credit('reclame', '2017–2018', 'Dag Allemaal', lead, 'Czar', 'Toon Aerts'),
	credit('reclame', '2017', 'Proximus, Closeness', 'Dorien', 'We Want You', {
		nl: 'verschillende regisseurs',
		en: 'various directors',
		fr: 'plusieurs réalisateurs'
	}),

	credit('stem', '2025', 'Therapie', 'Kirsten', 'Panenka'),
	credit('stem', '2018–2019', 'Lego Friends', 'Stephanie', 'SDI Media Belgium'),
	credit(
		'stem',
		'2018',
		'De Noodcentrale',
		{ nl: 'Verschillende bellers', en: 'Various callers', fr: 'Plusieurs appelants' },
		'De Chinezen'
	),
	credit('stem', '2016–2017', 'Descendants: Wicked World', 'CJ', 'SDI Media Belgium'),
	credit('stem', '2016', 'Backstage', 'Alya', 'SDI Media Belgium'),
	credit('stem', '2016', 'Soy Luna', 'Ali', 'SDI Media Belgium'),
	credit('stem', '2016', 'KC Undercover', 'Abby', 'SDI Media Belgium'),
	credit('stem', '2015', 'Thunderbirds', 'Marion', 'SDI Media Belgium')
];

export interface Photo {
	/** Path under static/, e.g. '/photos/headshot-1.jpg'. Empty shows a placeholder. */
	src: string;
	width: number;
	height: number;
	caption: string | L10n;
	/** Framing inside the arch at the top of the homepage, only used for the first photo. */
	heroCrop?: { position?: string; zoom?: number; origin?: string };
	/** Photographer. TODO: fill in, hidden while empty. */
	credit: string;
}

// The first is the portrait in the hero; the first two also show on the homepage.
export const photos: Photo[] = [
	{
		src: '/photos/dorien-schrijnemakers-studio.jpg',
		width: 427,
		height: 640,
		caption: { nl: 'Portret, studio', en: 'Portrait, studio', fr: 'Portrait, studio' },
		// Zoomed from the top left so the face sits in the middle of the arch with room above.
		heroCrop: { position: '50% 0', zoom: 1.14, origin: '0 0' },
		credit: ''
	},
	{
		src: '/photos/dorien-schrijnemakers-close-up.jpg',
		width: 1131,
		height: 1696,
		caption: { nl: 'Close-up', en: 'Close-up', fr: 'Gros plan' },
		credit: ''
	},
	{
		src: '/photos/dorien-schrijnemakers-headshot.jpg',
		width: 427,
		height: 640,
		caption: { nl: 'Headshot, studio', en: 'Headshot, studio', fr: 'Portrait serré, studio' },
		credit: ''
	},
	{
		src: '/photos/dorien-schrijnemakers-zittend.jpg',
		width: 1376,
		height: 2064,
		caption: { nl: 'Portret, zittend', en: 'Seated portrait', fr: 'Portrait assis' },
		credit: ''
	},
	{
		src: '/photos/dorien-schrijnemakers-ten-voeten-uit.jpg',
		width: 1376,
		height: 2064,
		caption: { nl: 'Ten voeten uit', en: 'Full length', fr: 'En pied' },
		credit: ''
	},
	{
		src: '/photos/dorien-schrijnemakers-portret.jpg',
		width: 960,
		height: 1350,
		caption: { nl: 'Headshot, kleur', en: 'Headshot, colour', fr: 'Portrait, couleur' },
		credit: ''
	},
	{
		src: '/photos/dorien-schrijnemakers-zwart-wit.jpg',
		width: 1600,
		height: 1066,
		caption: { nl: 'Headshot, zwart-wit', en: 'Headshot, black and white', fr: 'Portrait, noir et blanc' },
		credit: ''
	}
];
