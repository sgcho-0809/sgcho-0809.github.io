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
			'Sang-Gyu Cho’s research at Hanyang University on DEVS modeling, multi-robot task allocation, and virtual commissioning in NVIDIA Isaac Sim.',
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
		'hero.identity': 'Manufacturing Simulation & Digital Twins',
		'hero.cta.projects': 'View projects',
		'hero.cta.contact': 'Email me',
		'hero.intro':
			'I simulate production lines to find where materials wait and which robots should work together. I then test how virtual equipment responds to control commands before commissioning.',
		'profile.bio': 'Virtual commissioning, production line analysis, and heterogeneous mobile robots',
		'profile.location': 'Seoul, Korea',
		'profile.email': 'Email',
		'profile.github': 'GitHub',
		'profile.lab': 'Next Simulation Lab',
		'section.about': 'About',
		'section.news': 'News',
		'section.research': 'Research Interests',
		'section.projects': 'Projects',
		'section.publications': 'Publications & Presentations',
		'section.education': 'Education',
		'section.experience': 'Experience & Leadership',
		'section.awards': 'Awards',
		'section.skills': 'Skills',
		'summary.about': 'Education, KITECH internship, awards, and technical skills',
		'summary.news': 'Thesis defense, talks, and lab updates',
		'summary.research': 'Robot team formation, control validation, and bottleneck analysis',
		'summary.projects':
			'Virtual commissioning with LG Electronics, SDF robotics, and production modeling with KITECH',
		'summary.publications': 'Journal article, master’s thesis, talks, and co-authored work',
		'about.intro':
			'I’m Sang-Gyu Cho, a master’s student in Industrial and Management Engineering at Hanyang University’s Next Simulation Lab. My interest in production planning began at KITECH, where I studied why jobs queued at some machines while others were available.',
		'about.focus':
			'My graduate research extends that question to robots and equipment. I model order flow in DEVS and replay event logs in Unity to trace delays. In a project with LG Electronics, I generated control code from equipment specifications and tested robot arms and conveyors in NVIDIA Isaac Sim.',
		'about.advisor': 'Advisor',
		'research.results': 'Key results',
		'projects.featured': 'Featured Projects',
		'projects.other': 'Lab Setup & Internship',
		'projects.contribution': 'Contribution',
		'projects.outcome': 'Outcome',
		'projects.contributionOutcome': 'Contribution & outcome',
		'pub.journal': 'Journal Article',
		'pub.thesis': 'Master’s Thesis',
		'pub.oral': 'Oral Presentations',
		'pub.coauthored': 'Co-authored Conference Papers',
		'pub.findings': 'Findings',
		'pub.summary': 'Summary',
		'pub.results': 'Results',
		'pub.labNews': 'Lab news',
		'pub.nslAll': 'All NSL publications',
		'ref.journal': 'Journal article',
		'ref.talk': 'Talk',
		'common.details': 'Details',
		'common.related': 'Related',
		'common.present': 'Present',
	},
	ko: {
		'site.title': '조상규 | 포트폴리오',
		'site.description':
			'한양대학교 차세대시뮬레이션연구실 조상규의 연구와 프로젝트. DEVS 기반 제조물류 분석, 이기종 AMR 협업, Isaac Sim 가상시운전을 소개합니다.',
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
		'hero.identity': '제조 시뮬레이션과 디지털 트윈',
		'hero.cta.projects': '프로젝트 보기',
		'hero.cta.contact': '이메일 보내기',
		'hero.intro':
			'생산라인을 구축하기 전에 자재가 어디서 대기하는지, 어떤 로봇이 함께 움직여야 하는지 분석합니다. 가상 설비에 제어 명령을 보내 설계한 동작도 확인합니다.',
		'profile.bio': '가상시운전, 생산라인 분석, 이기종 이동로봇 협업',
		'profile.location': '서울, 대한민국',
		'profile.email': '이메일',
		'profile.github': 'GitHub',
		'profile.lab': '차세대시뮬레이션연구실',
		'section.about': '소개',
		'section.news': '소식',
		'section.research': '연구 분야',
		'section.projects': '프로젝트',
		'section.publications': '논문 및 발표',
		'section.education': '학력',
		'section.experience': '경력과 활동',
		'section.awards': '수상',
		'section.skills': '기술과 적용 사례',
		'summary.about': '한양대에서의 연구와 한국생산기술연구원 현장실습',
		'summary.news': '석사논문 심사, 학회 발표, 연구실 소식',
		'summary.research': '로봇 팀 구성, 설비 제어 검증, 생산 병목 분석',
		'summary.projects': 'LG전자 가상시운전, SDF 로봇 협업, KITECH 생산라인 분석',
		'summary.publications': '학술지 논문, 석사논문, 학회 발표와 공동연구',
		'about.intro':
			'한양대학교 산업경영공학과 차세대시뮬레이션연구실에서 석사과정을 밟고 있는 조상규입니다. 한국생산기술연구원에서 병렬 설비에 작업이 몰리는 문제를 분석하면서 생산계획에 관심을 갖게 됐습니다.',
		'about.focus':
			'대학원에서는 자재를 옮기는 로봇과 설비의 동작까지 연구 범위를 넓혔습니다. DEVS로 주문부터 출고까지의 흐름을 모델링하고, Unity에서 작업 기록을 재생해 대기가 길어진 원인을 찾습니다. LG전자와의 산학과제에서는 제어 명세로부터 코드를 생성하고 NVIDIA Isaac Sim에서 로봇팔과 컨베이어의 동작을 검증했습니다.',
		'about.advisor': '지도교수',
		'research.results': '대표 결과',
		'projects.featured': '대표 프로젝트',
		'projects.other': '실험실 구축과 인턴 프로젝트',
		'projects.contribution': '기여',
		'projects.outcome': '결과',
		'projects.contributionOutcome': '기여와 결과',
		'pub.journal': '학술지 논문',
		'pub.thesis': '석사학위논문',
		'pub.oral': '구두 발표',
		'pub.coauthored': '공동저자 학회 논문',
		'pub.findings': '연구 결과',
		'pub.summary': '연구 요약',
		'pub.results': '발표 결과',
		'pub.labNews': '연구실 발표 소식',
		'pub.nslAll': 'NSL 연구 실적',
		'ref.journal': '학술지 논문',
		'ref.talk': '구두 발표',
		'common.details': '자세히 보기',
		'common.related': '관련 항목',
		'common.present': '현재',
	},
	ja: {
		'site.title': 'チョ・サンギュ | ポートフォリオ',
		'site.description':
			'漢陽大学のSang-Gyu ChoによるDEVSを用いた生産物流分析、異種AMRの協調、Isaac Simでの仮想試運転に関する研究とプロジェクト。',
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
		'hero.identity': '生産シミュレーションとデジタルツイン',
		'hero.cta.projects': 'プロジェクトを見る',
		'hero.cta.contact': 'メールを送る',
		'hero.intro':
			'生産ラインの立ち上げ前に、部材がどこで滞留し、どのロボットが連携すべきかを分析します。仮想設備に制御指令を送り、設計どおりに動くかも確かめます。',
		'profile.bio': 'バーチャルコミッショニング、生産ライン分析、異種移動ロボットの協調',
		'profile.location': 'ソウル、韓国',
		'profile.email': 'メール',
		'profile.github': 'GitHub',
		'profile.lab': 'Next Simulation Lab',
		'section.about': 'プロフィール',
		'section.news': 'ニュース',
		'section.research': '研究分野',
		'section.projects': 'プロジェクト',
		'section.publications': '論文・発表',
		'section.education': '学歴',
		'section.experience': '経歴と活動',
		'section.awards': '受賞',
		'section.skills': 'スキルと活用例',
		'summary.about': '学歴、KITECHでの実習、受賞歴、技術',
		'summary.news': '修士論文審査、学会発表、研究室の近況',
		'summary.research': 'ロボットのチーム編成、設備制御の検証、ボトルネック分析',
		'summary.projects': 'LG電子との仮想試運転、SDFでのロボット協調、KITECHとの生産分析',
		'summary.publications': '学術誌論文、修士論文、学会発表、共同研究',
		'about.intro':
			'漢陽大学産業経営工学科のNext Simulation Labで修士課程に在籍するSang-Gyu Choです。KITECHで、並列設備の一部に作業が集中する原因を分析したことをきっかけに、生産計画に関心を持ちました。',
		'about.focus':
			'大学院では搬送ロボットや設備の動作も研究しています。DEVSで受注から出荷までをモデル化し、Unityでログを再生して待ち時間の原因を調べます。LG電子との共同研究では、仕様書から制御コードを生成し、NVIDIA Isaac Simでロボットアームとコンベヤの動作を検証しました。',
		'about.advisor': '指導教員',
		'research.results': '主な結果',
		'projects.featured': '主なプロジェクト',
		'projects.other': '研究室での構築とインターン',
		'projects.contribution': '担当',
		'projects.outcome': '成果',
		'projects.contributionOutcome': '担当と成果',
		'pub.journal': '学術誌論文',
		'pub.thesis': '修士論文',
		'pub.oral': '口頭発表',
		'pub.coauthored': '共著による学会論文',
		'pub.findings': '研究結果',
		'pub.summary': '研究概要',
		'pub.results': '発表結果',
		'pub.labNews': '研究室ニュース',
		'pub.nslAll': 'NSLの研究業績',
		'ref.journal': '学術誌論文',
		'ref.talk': '口頭発表',
		'common.details': '詳細を見る',
		'common.related': '関連',
		'common.present': '現在',
	},
	zh: {
		'site.title': 'Sang-Gyu Cho | 作品集',
		'site.description':
			'汉阳大学 Sang-Gyu Cho 的研究与项目，涵盖基于 DEVS 的生产物流分析、异构 AMR 协作和 Isaac Sim 虚拟调试。',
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
		'hero.identity': '制造仿真与数字孪生',
		'hero.cta.projects': '查看项目',
		'hero.cta.contact': '发送邮件',
		'hero.intro':
			'我在产线投产前模拟物料流动，找出等待发生的位置，研究如何为任务匹配合适的机器人，并向虚拟设备发送控制指令，验证实际响应是否符合设计。',
		'profile.bio': '虚拟调试、产线分析与异构移动机器人协作',
		'profile.location': '韩国首尔',
		'profile.email': '邮箱',
		'profile.github': 'GitHub',
		'profile.lab': 'Next Simulation Lab',
		'section.about': '简介',
		'section.news': '动态',
		'section.research': '研究方向',
		'section.projects': '项目',
		'section.publications': '论文与学术报告',
		'section.education': '教育背景',
		'section.experience': '经历与活动',
		'section.awards': '获奖',
		'section.skills': '技能与应用',
		'summary.about': '教育背景、KITECH 实习、获奖与技能',
		'summary.news': '硕士论文答辩、会议报告与实验室动态',
		'summary.research': '机器人组队、设备控制验证与瓶颈分析',
		'summary.projects': 'LG 电子虚拟调试、SDF 机器人协作与 KITECH 产线分析',
		'summary.publications': '期刊论文、硕士论文、学术报告与合作研究',
		'about.intro':
			'我是 Sang-Gyu Cho，在汉阳大学产业经营工学系 Next Simulation Lab 攻读硕士学位。在 KITECH 实习时，我分析了并行设备中任务集中在部分设备上的原因，由此开始关注生产计划。',
		'about.focus':
			'研究生阶段，我将研究扩展到搬运机器人和设备控制。我用 DEVS 建模从接单到出货的流程，在 Unity 中回放事件日志以定位延误。在与 LG 电子合作的项目中，我根据设备规范生成控制代码，并在 NVIDIA Isaac Sim 中验证机械臂和输送机的动作。',
		'about.advisor': '导师',
		'research.results': '主要结果',
		'projects.featured': '代表项目',
		'projects.other': '实验室建设与实习项目',
		'projects.contribution': '我的贡献',
		'projects.outcome': '成果',
		'projects.contributionOutcome': '贡献与成果',
		'pub.journal': '期刊论文',
		'pub.thesis': '硕士学位论文',
		'pub.oral': '口头报告',
		'pub.coauthored': '合作会议论文',
		'pub.findings': '研究结果',
		'pub.summary': '研究摘要',
		'pub.results': '报告结果',
		'pub.labNews': '实验室新闻',
		'pub.nslAll': 'NSL 全部研究成果',
		'ref.journal': '期刊论文',
		'ref.talk': '口头报告',
		'common.details': '查看详情',
		'common.related': '相关',
		'common.present': '至今',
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
