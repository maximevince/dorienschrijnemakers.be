export const langs = ['nl', 'en', 'fr'] as const;
export type Lang = (typeof langs)[number];

/** A text that exists in every language. */
export type L10n = Record<Lang, string>;

/** Picks the right language; plain strings (titles, names) are the same everywhere. */
export const tr = (value: string | L10n, lang: Lang): string =>
	typeof value === 'string' ? value : value[lang];

export type Category = 'theater' | 'tv' | 'reclame' | 'stem';

interface Ui {
	description: string;
	nav: { showreel: string; cv: string; photos: string; contact: string };
	tagline: string;
	sticker: [string, string];
	categories: Record<Category, string>;
	categoryLinks: Record<Category, string>;
	director: Record<Category, string>;
	all: string;
	play: string;
	videoSoon: string;
	cvDownload: string;
	photosAll: string;
	photosIntro: string;
	photoBy: string;
	download: string;
	contactTitle: string;
	home: string;
	placeholderNote: string;
}

export const ui: Record<Lang, Ui> = {
	nl: {
		description:
			'Dorien Schrijnemakers is actrice en zangeres. Bekijk haar showreel, cv en foto’s voor theater, televisie en reclame.',
		nav: { showreel: 'Showreel', cv: 'Cv', photos: 'Foto’s', contact: 'Contact' },
		tagline: 'Speelt, zingt en verkoopt zelfs je wasmiddel.',
		sticker: ['Actrice', 'en zangeres'],
		categories: { theater: 'Theater', tv: 'Televisie', reclame: 'Reclame', stem: 'Stemwerk' },
		categoryLinks: {
			theater: 'Voorstellingen bekijken',
			tv: 'Rollen bekijken',
			reclame: 'Spots bekijken',
			stem: 'Stemrollen bekijken'
		},
		director: { theater: 'Regie', tv: 'Regie', reclame: 'Regie', stem: 'Regie' },
		all: 'Alles',
		play: 'Video afspelen',
		videoSoon: 'Video volgt binnenkort',
		cvDownload: 'Volledig cv downloaden (pdf)',
		photosAll: 'Alle foto’s bekijken',
		photosIntro: 'Headshots in hoge resolutie.',
		photoBy: 'Foto:',
		download: 'Downloaden',
		contactTitle: 'Dorien boeken?',
		home: 'Terug naar home',
		placeholderNote: 'Deze site is in opbouw: tekst en beelden zijn voorlopig.'
	},
	en: {
		description:
			'Dorien Schrijnemakers is an actress and singer. See her showreel, résumé and photos for theatre, television and commercials.',
		nav: { showreel: 'Showreel', cv: 'Résumé', photos: 'Photos', contact: 'Contact' },
		tagline: 'Acts, sings and even sells your washing powder.',
		sticker: ['Actress', 'and singer'],
		categories: { theater: 'Theatre', tv: 'Television', reclame: 'Commercials', stem: 'Voice work' },
		categoryLinks: {
			theater: 'See the productions',
			tv: 'See the roles',
			reclame: 'See the spots',
			stem: 'See the voice roles'
		},
		director: { theater: 'Director', tv: 'Director', reclame: 'Director', stem: 'Director' },
		all: 'All',
		play: 'Play video',
		videoSoon: 'Video coming soon',
		cvDownload: 'Download full résumé (pdf)',
		photosAll: 'See all photos',
		photosIntro: 'Headshots in high resolution.',
		photoBy: 'Photo:',
		download: 'Download',
		contactTitle: 'Book Dorien?',
		home: 'Back to home',
		placeholderNote: 'This site is under construction: text and images are provisional.'
	},
	fr: {
		description:
			'Dorien Schrijnemakers est actrice et chanteuse. Découvrez sa bande démo, son cv et ses photos pour le théâtre, la télévision et la publicité.',
		nav: { showreel: 'Bande démo', cv: 'Cv', photos: 'Photos', contact: 'Contact' },
		tagline: 'Joue, chante et vend même votre produit de lessive.',
		sticker: ['Actrice', 'et chanteuse'],
		categories: { theater: 'Théâtre', tv: 'Télévision', reclame: 'Publicité', stem: 'Doublage' },
		categoryLinks: {
			theater: 'Voir les spectacles',
			tv: 'Voir les rôles',
			reclame: 'Voir les spots',
			stem: 'Voir les doublages'
		},
		director: {
			theater: 'Mise en scène',
			tv: 'Réalisation',
			reclame: 'Réalisation',
			stem: 'Direction'
		},
		all: 'Tout',
		play: 'Lire la vidéo',
		videoSoon: 'Vidéo bientôt disponible',
		cvDownload: 'Télécharger le cv complet (pdf)',
		photosAll: 'Voir toutes les photos',
		photosIntro: 'Portraits en haute résolution.',
		photoBy: 'Photo :',
		download: 'Télécharger',
		contactTitle: 'Engager Dorien ?',
		home: 'Retour à l’accueil',
		placeholderNote: 'Ce site est en construction : textes et images sont provisoires.'
	}
};
