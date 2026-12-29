import { localizePath, useTranslations, type Lang } from '../i18n/ui';
import { projects } from './projects';
import { journal, talks, thesis } from './publications';
import { research } from './research';
import type { Ref } from './types';

/** Resolve a cross-page reference to a localized href and a label naming the target card. */
export function resolveRef(ref: Ref, lang: Lang): { href: string; label: string } {
	const t = useTranslations(lang);
	const href = `${localizePath(`/${ref.page}/`, lang)}#${ref.id}`;
	return { href, label: `${t(`nav.${ref.page}`)} · ${refLabel(ref, lang)}` };
}

function refLabel({ page, id }: Ref, lang: Lang): string {
	const t = useTranslations(lang);
	const missing = () => {
		throw new Error(`Unknown reference: ${page}#${id}`);
	};

	if (page === 'research') return research.find((item) => item.id === id)?.title[lang] ?? missing();
	if (page === 'projects') return projects.find((item) => item.id === id)?.title[lang] ?? missing();
	if (page === 'publications') {
		if (id === thesis.id) return t('pub.thesis');
		const article = journal.find((item) => item.id === id);
		if (article) return `${t('ref.journal')} (${article.date.slice(0, 4)})`;
		const talk = talks.find((item) => item.id === id);
		if (talk) return `${t('ref.talk')} (${talk.date})`;
	}
	return missing();
}
