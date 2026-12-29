import type { Lang, Page } from '../i18n/ui';

/** Text written once per language. */
export type Localized = Record<Lang, string>;

/** A link to a card on another page: rendered as localizePath(`/${page}/`) + `#${id}`. */
export interface Ref {
	page: Page;
	id: string;
}

export interface ExternalLink {
	label: string | Localized;
	href: string;
}
