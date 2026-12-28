export const languages = {
	en: 'English',
	ko: '한국어',
	ja: '日本語',
	zh: '中文',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'en';

/** Top-level pages, in menu order. Each lives at /<slug>/ and /<lang>/<slug>/. */
export const pages = ['about', 'news', 'research', 'projects', 'publications'] as const;

export type Page = (typeof pages)[number];

export const ui = {
	en: {
		'site.title': 'Sang-Gyu Cho | Portfolio',
		'site.description':
			'Sang-Gyu Cho — M.S. student at Hanyang University researching smart manufacturing simulation, digital twins, and collaborative intelligence for heterogeneous robots.',
		'nav.about': 'About',
		'nav.news': 'News',
		'nav.research': 'Research',
		'nav.projects': 'Projects',
		'nav.publications': 'Publications',
		'lang.label': 'Language',
		'theme.toggle': 'Toggle light/dark mode',
		'hero.name': 'Sang-Gyu Cho',
		'hero.role': 'M.S. Student, Industrial & Management Engineering, Hanyang University',
		'hero.affiliation': 'Hanyang University · Next Simulation Lab',
		'hero.identity': 'Smart Manufacturing Simulation & Digital Twin',
		'hero.cta.projects': 'View projects',
		'hero.cta.contact': 'Email me',
		'hero.intro':
			'I model manufacturing and logistics systems with DEVS, Unity, and Isaac Sim, focusing on virtual operational validation and collaborative robot operation.',
		'profile.bio': 'Simulation, digital twins, and collaborative intelligence for heterogeneous robots.',
		'profile.location': 'Seoul, Korea',
		'profile.email': 'Email',
		'profile.github': 'GitHub',
		'profile.lab': 'Next Simulation Lab',
		'section.about': 'About',
		'section.news': 'News',
		'section.research': 'Research Interests',
		'section.projects': 'Projects',
		'section.publications': 'Publications & Presentations',
		'section.awards': 'Awards',
		'section.skills': 'Skills',
		'summary.about': 'Background, education, awards, and skills.',
		'summary.news': 'Recent presentations, awards, and project updates.',
		'summary.research': 'Digital twins, manufacturing simulation, and multi-robot collaboration.',
		'summary.projects': 'Industry and government R&D projects with LG Electronics, KITECH, and KEIT.',
		'summary.publications': 'Journal papers and conference presentations.',
		'common.comingSoon': 'Content coming soon.',
		'about.intro':
			'My research focuses on <strong>Simulation, Digital Twin, and Physical AI</strong> for intelligent manufacturing and logistics systems.',
		'about.focus':
			'I specialize in <strong>collaborative intelligence for heterogeneous robots</strong> and <strong>virtual commissioning</strong>, leveraging DEVS-based simulation, reinforcement learning, and NVIDIA Isaac Sim to optimize system operations and validate behaviors before real-world deployment.',
	},
	ko: {
		'site.title': '조상규 | 포트폴리오',
		'site.description':
			'조상규 — 한양대학교 산업경영공학과 석사과정. 스마트 제조 시뮬레이션, 디지털 트윈, 이기종 로봇 협업 지능을 연구합니다.',
		'nav.about': '소개',
		'nav.news': '소식',
		'nav.research': '연구',
		'nav.projects': '프로젝트',
		'nav.publications': '논문',
		'lang.label': '언어',
		'theme.toggle': '라이트/다크 모드 전환',
		'hero.name': '조상규',
		'hero.role': '한양대학교 산업경영공학과 석사과정',
		'hero.affiliation': '한양대학교 · 차세대시뮬레이션연구실',
		'hero.identity': '스마트 제조 시뮬레이션 & 디지털 트윈',
		'hero.cta.projects': '프로젝트 보기',
		'hero.cta.contact': '이메일 보내기',
		'hero.intro':
			'DEVS, Unity, Isaac Sim으로 제조·물류 시스템을 모델링하고, 가상 운영 검증과 이기종 로봇 협업 운영을 연구합니다.',
		'profile.bio': '시뮬레이션, 디지털 트윈, 이기종 로봇 협업 지능',
		'profile.location': '서울, 대한민국',
		'profile.email': '이메일',
		'profile.github': 'GitHub',
		'profile.lab': '차세대시뮬레이션연구실',
		'section.about': '소개',
		'section.news': '소식',
		'section.research': '연구 분야',
		'section.projects': '프로젝트',
		'section.publications': '논문 및 발표',
		'section.awards': '수상',
		'section.skills': '기술',
		'summary.about': '학력, 경력, 수상, 보유 기술',
		'summary.news': '최근 발표, 수상, 과제 소식',
		'summary.research': '디지털 트윈, 제조 시뮬레이션, 이기종 로봇 협업',
		'summary.projects': 'LG전자 · KITECH · KEIT 산학 및 국가 R&D 과제',
		'summary.publications': '학술지 논문과 학회 발표',
		'common.comingSoon': '내용 준비 중입니다.',
		'about.intro':
			'저의 연구는 지능형 제조·물류 시스템을 위한 <strong>시뮬레이션, 디지털 트윈, 피지컬 AI</strong>에 초점을 두고 있습니다.',
		'about.focus':
			'특히 <strong>이기종 로봇 협업 지능</strong>과 <strong>가상 시운전(Virtual Commissioning)</strong>을 전문으로 하며, DEVS 기반 시뮬레이션, 강화학습, NVIDIA Isaac Sim을 활용해 시스템 운영을 최적화하고 실제 배포 전에 동작을 검증합니다.',
	},
	ja: {
		'site.title': 'チョ・サンギュ | ポートフォリオ',
		'site.description':
			'チョ・サンギュ — 漢陽大学校 産業経営工学科 修士課程。スマート製造シミュレーション、デジタルツイン、異種ロボットの協調知能を研究しています。',
		'nav.about': 'プロフィール',
		'nav.news': 'ニュース',
		'nav.research': '研究',
		'nav.projects': 'プロジェクト',
		'nav.publications': '業績',
		'lang.label': '言語',
		'theme.toggle': 'ライト/ダークモード切替',
		'hero.name': 'チョ・サンギュ',
		'hero.role': '漢陽大学校 産業経営工学科 修士課程',
		'hero.affiliation': '漢陽大学校 · Next Simulation Lab',
		'hero.identity': 'スマート製造シミュレーション & デジタルツイン',
		'hero.cta.projects': 'プロジェクトを見る',
		'hero.cta.contact': 'メールを送る',
		'hero.intro':
			'DEVS、Unity、Isaac Simを用いて製造・物流システムをモデル化し、仮想運用検証と異種ロボットの協調運用を研究しています。',
		'profile.bio': 'シミュレーション、デジタルツイン、異種ロボットの協調知能',
		'profile.location': 'ソウル、韓国',
		'profile.email': 'メール',
		'profile.github': 'GitHub',
		'profile.lab': 'Next Simulation Lab',
		'section.about': 'プロフィール',
		'section.news': 'ニュース',
		'section.research': '研究分野',
		'section.projects': 'プロジェクト',
		'section.publications': '論文・発表',
		'section.awards': '受賞',
		'section.skills': 'スキル',
		'summary.about': '学歴、経歴、受賞、スキル',
		'summary.news': '最近の発表、受賞、プロジェクトの近況',
		'summary.research': 'デジタルツイン、製造シミュレーション、異種ロボット協調',
		'summary.projects': 'LGエレクトロニクス・KITECH・KEITとの産学連携および国家R&D課題',
		'summary.publications': '学術論文と学会発表',
		'common.comingSoon': '準備中です。',
		'about.intro':
			'私の研究は、知能型製造・物流システムのための<strong>シミュレーション、デジタルツイン、フィジカルAI</strong>に焦点を当てています。',
		'about.focus':
			'特に<strong>異種ロボットの協調知能</strong>と<strong>バーチャルコミッショニング</strong>を専門とし、DEVSベースのシミュレーション、強化学習、NVIDIA Isaac Simを活用して、システム運用の最適化と実環境導入前の動作検証に取り組んでいます。',
	},
	zh: {
		'site.title': 'Sang-Gyu Cho | 作品集',
		'site.description':
			'Sang-Gyu Cho — 汉阳大学产业经营工学专业硕士研究生，研究智能制造仿真、数字孪生与异构机器人协同智能。',
		'nav.about': '简介',
		'nav.news': '动态',
		'nav.research': '研究',
		'nav.projects': '项目',
		'nav.publications': '论文',
		'lang.label': '语言',
		'theme.toggle': '切换浅色/深色模式',
		'hero.name': 'Sang-Gyu Cho',
		'hero.role': '汉阳大学 产业经营工学 硕士研究生',
		'hero.affiliation': '汉阳大学 · Next Simulation Lab',
		'hero.identity': '智能制造仿真 & 数字孪生',
		'hero.cta.projects': '查看项目',
		'hero.cta.contact': '发送邮件',
		'hero.intro':
			'我使用 DEVS、Unity 和 Isaac Sim 对制造与物流系统进行建模，专注于虚拟运营验证与异构机器人协同运营。',
		'profile.bio': '仿真、数字孪生、异构机器人协同智能',
		'profile.location': '韩国首尔',
		'profile.email': '邮箱',
		'profile.github': 'GitHub',
		'profile.lab': 'Next Simulation Lab',
		'section.about': '简介',
		'section.news': '动态',
		'section.research': '研究方向',
		'section.projects': '项目',
		'section.publications': '论文与学术报告',
		'section.awards': '获奖',
		'section.skills': '技能',
		'summary.about': '教育背景、经历、获奖与技能',
		'summary.news': '近期报告、获奖与项目动态',
		'summary.research': '数字孪生、制造仿真、异构机器人协同',
		'summary.projects': '与 LG电子、KITECH、KEIT 合作的产学及国家研发项目',
		'summary.publications': '期刊论文与学术会议报告',
		'common.comingSoon': '内容即将上线。',
		'about.intro': '我的研究聚焦于面向智能制造与物流系统的<strong>仿真、数字孪生与物理AI</strong>。',
		'about.focus':
			'我专注于<strong>异构机器人协同智能</strong>与<strong>虚拟调试</strong>，利用基于 DEVS 的仿真、强化学习和 NVIDIA Isaac Sim 优化系统运营，并在实际部署前验证系统行为。',
	},
} as const;

export type UiKey = keyof (typeof ui)[typeof defaultLang];

export function useTranslations(lang: Lang) {
	return (key: UiKey) => ui[lang][key] ?? ui[defaultLang][key];
}

export function pageTitleKey(page: Page): UiKey {
	return `section.${page}`;
}

export function toLang(locale: string | undefined): Lang {
	return locale && locale in languages ? (locale as Lang) : defaultLang;
}

const prefixedLangs = (Object.keys(languages) as Lang[]).filter((lang) => lang !== defaultLang);
const localePrefix = new RegExp(`^/(${prefixedLangs.join('|')})(?=/|$)`);

/** Map a pathname to the same page in another language ('/foo' <-> '/ko/foo'). */
export function localizePath(pathname: string, target: Lang): string {
	const stripped = pathname.replace(localePrefix, '') || '/';
	return target === defaultLang ? stripped : `/${target}${stripped === '/' ? '/' : stripped}`;
}

/** getStaticPaths for src/pages/[lang]/: one copy of each page per non-default language. */
export function localizedPaths() {
	return prefixedLangs.map((lang) => ({ params: { lang } }));
}
