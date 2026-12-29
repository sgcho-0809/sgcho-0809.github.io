import type { ExternalLink, Localized, Ref } from './types';

/** Author lists keep the original order. My own name is highlighted wherever it appears. */
export const selfNames = ['조상규', 'Sang-Gyu Cho'];

/** Original (Korean) titles stay as published on every language page; `titleEn` is the English title. */
interface Paper {
	id: string;
	date: string;
	titleKo: string;
	titleEn: string;
	/** Korean names, plus the English spelling when it was published. Pages without `en` use Korean. */
	authors: { ko: string[]; en?: string[] };
	links: ExternalLink[];
	refs: Ref[];
}

export interface JournalArticle extends Paper {
	index: string;
	venue: { ko: string; en: string };
	citation: string;
	findings: Localized;
}

export interface Thesis extends Paper {
	school: Localized;
	status: Localized;
	summary: Localized;
}

export interface Talk extends Paper {
	place: Localized;
	venue: { ko: string; en: string };
	results?: Localized;
}

export interface CoauthoredSession {
	date: string;
	venue: { ko: string; en: string };
	papers: { title: string; authors: string[] }[];
}

export const journal: JournalArticle[] = [
	{
		id: 'inline-rework',
		date: '2026.06',
		index: 'KCI',
		titleKo: '카테터 제조 공정 재작업 운영 개선을 위한 DEVS 기반 자동화 Inline Rework Loop 설계 및 시뮬레이션',
		titleEn:
			'DEVS-Based Automated Inline Rework Loop Design and Simulation for Improving Rework Operations in a Catheter Manufacturing Process',
		authors: {
			ko: ['김준우', '조상규', '이관영', '원홍인', '서경민'],
			en: ['Jun-Woo Kim', 'Sang-Gyu Cho', 'Kwan-Yoeng Lee', 'Hong-In Won', 'Kyung-Min Seo'],
		},
		venue: { ko: '한국시뮬레이션학회 논문지', en: 'Journal of the Korea Society for Simulation' },
		citation: '35(2), 13–23',
		links: [
			{ label: 'DOI 10.9709/JKSS.2026.35.2.013', href: 'https://doi.org/10.9709/JKSS.2026.35.2.013' },
			{
				label: 'KCI',
				href: 'https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART003357256',
			},
		],
		findings: {
			en: 'We simulated 1,000 sheaths and 1,000 dilators with a 3% rework rate at each stage. Returning parts immediately after inspection increased total output by about 10.1% compared with next-day rework, although the full run took slightly longer.',
			ko: '쉬스와 딜레이터를 각각 1,000개 투입하고 공정별 재작업률을 3%로 설정했습니다. 검사 직후 재작업품을 다시 투입하자 다음 날 처리하는 방식보다 전체 공정 시간은 다소 늘었지만 총생산량은 약 10.1% 증가했습니다.',
			ja: 'シースとダイレータを各1,000個、各工程の再加工率を3%としたシミュレーションでは、検査直後に再投入すると翌日処理に比べて全体の処理時間はやや延びましたが、総生産量は約10.1%増えました。',
			zh: '仿真投入 1,000 个鞘管和 1,000 个扩张器，各工序返工率为 3%。与次日返工相比，检验后立即返工使总处理时间略有延长，但总产量增加约 10.1%。',
		},
		refs: [
			{ page: 'projects', id: 'catheter' },
			{ page: 'research', id: 'line-analysis' },
		],
	},
];

export const thesis: Thesis = {
	id: 'thesis',
	date: '2026.12',
	titleKo: '제조물류 환경에서 이기종 AMR 협업을 위한 계층형 다중 로봇 작업 할당 프레임워크: 팀 구성과 제어 구조에 따른 성능 평가',
	titleEn:
		'Hierarchical Multi-Robot Task Allocation Framework for Heterogeneous AMR Collaboration in Manufacturing Logistics: Performance Evaluation by Team Composition and Control Structure',
	authors: { ko: ['조상규'], en: ['Sang-Gyu Cho'] },
	school: { en: 'Hanyang University', ko: '한양대학교', ja: '漢陽大学', zh: '汉阳大学' },
	status: {
		en: 'Defense passed in December 2026. Graduation expected in February 2027.',
		ko: '2026년 12월 심사 통과, 2027년 2월 졸업 예정',
		ja: '2026年12月に審査合格、2027年2月修了予定',
		zh: '2026 年 12 月通过答辩，预计 2027 年 2 月毕业',
	},
	summary: {
		en: 'I compared when teams could change, who recruited members, and how candidate teams were selected. In the baseline comparison, only one team was feasible at roughly 98–99% of decisions. Under those conditions, changing when robots could regroup affected lead time more than changing the selection rule.',
		ko: '팀을 언제 바꾸는지, 누가 팀원을 결정하는지, 어떤 규칙으로 후보를 선택하는지를 나누어 비교했습니다. 기본 비교에서 팀을 정하는 시점의 약 98~99%는 가능한 팀이 하나뿐이었습니다. 이 조건에서는 선택 규칙을 바꾸는 것보다 팀을 다시 구성할 수 있는 시점을 바꾸는 편이 리드타임에 더 큰 영향을 미쳤습니다.',
		ja: 'チームを再編する時点、メンバーの決定主体、選択規則を分けて比較しました。基本条件では約98～99%の判断で候補が1組しかなく、選択規則よりも再編のタイミングがリードタイムに大きく影響しました。',
		zh: '我分别比较了重组时机、决策主体和团队选择规则。在基准对比中，约 98% 至 99% 的决策只有一个可行团队。在这些条件下，调整组队时机对提前期的影响大于更换选择规则。',
	},
	links: [],
	refs: [{ page: 'research', id: 'mrta' }],
};

export const talks: Talk[] = [
	{
		id: 'amr-2026',
		date: '2026.06',
		place: { en: 'Gyeongju', ko: '경주', ja: '慶州', zh: '庆州' },
		titleKo: '이기종 AMR의 팀 기반 협업 운영을 위한 계층적 DEVS 모델링 및 시뮬레이션 분석',
		titleEn: 'Hierarchical DEVS Modeling and Simulation Analysis for Team-Based Cooperative Operation of Heterogeneous AMR',
		authors: { ko: ['조상규', '임대경', '이승효', '서경민'] },
		venue: {
			ko: '한국시뮬레이션학회 2026 춘계공동학술대회',
			en: '2026 Joint Spring Conference, Korea Society for Simulation',
		},
		links: [
			{
				label: { en: 'Lab news', ko: '연구실 발표 소식', ja: '研究室ニュース', zh: '实验室新闻' },
				href: 'https://nsl.hanyang.ac.kr/board/article/123',
			},
		],
		results: {
			en: 'Across 30 simulation runs per strategy, hierarchical team formation reduced mean makespan from 44.2 to 36.8 hours (16.7%) compared with fixed teams. The on-time rate rose from 83.5% to 92.7%.',
			ko: '운영 전략별로 30회 시뮬레이션한 결과, 고정 팀 대비 계층형 동적 팀 구성에서 전체 주문 완료시간이 평균 44.2시간에서 36.8시간으로 약 16.7% 줄었고 납기 준수율은 83.5%에서 92.7%로 높아졌습니다.',
			ja: '各方式で30回シミュレーションした結果、固定チームと比べて階層型の動的編成では平均メイクスパンが44.2時間から36.8時間へ約16.7%短縮し、納期遵守率は83.5%から92.7%に上がりました。',
			zh: '每种策略运行 30 次仿真。与固定团队相比，分层动态组队将平均总完工时间从 44.2 小时缩短至 36.8 小时，降幅约 16.7%，准时交付率从 83.5% 提升至 92.7%。',
		},
		refs: [{ page: 'projects', id: 'sdf' }],
	},
	{
		id: 'cde-2026',
		date: '2026.02',
		place: { en: 'Pyeongchang', ko: '평창', ja: '平昌', zh: '平昌' },
		titleKo: '카테터 의료기기 생산라인 Cycle Time 분석을 위한 단독 및 연동형 시뮬레이터 구현 방식 비교',
		titleEn:
			'Comparative Study of Standalone and Interoperated Simulation Architectures for Cycle Time Analysis in Catheter Medical Device Manufacturing',
		authors: { ko: ['조상규', '김준우', '원홍인', '서경민'] },
		venue: {
			ko: '한국CDE학회 2026 동계학술대회',
			en: '2026 Winter Conference, Society for Computational Design and Engineering',
		},
		links: [],
		refs: [{ page: 'projects', id: 'catheter' }],
	},
	{
		id: 'amr-2025',
		date: '2025.06',
		place: { en: 'Jeju', ko: '제주', ja: '済州', zh: '济州' },
		titleKo: '제조 공정 간 이기종 AMR 협업을 위한 DEVS 기반 시뮬레이션 모델 설계 제안',
		titleEn: 'A Proposal for DEVS-Based Simulation Model Design for Heterogeneous AMR Collaboration in Manufacturing Processes',
		authors: { ko: ['조상규', '홍제국', '정서현', '서경민'] },
		venue: {
			ko: '한국시뮬레이션학회 2025 춘계공동학술대회',
			en: '2025 Joint Spring Conference, Korea Society for Simulation',
		},
		links: [
			{
				label: { en: 'Lab news', ko: '연구실 발표 소식', ja: '研究室ニュース', zh: '实验室新闻' },
				href: 'https://nsl.hanyang.ac.kr/board/article/80',
			},
		],
		refs: [],
	},
];

export const coauthored: CoauthoredSession = {
	date: '2025.12.12',
	venue: {
		ko: '한국시뮬레이션학회 2025 추계공동학술대회',
		en: '2025 Joint Fall Conference, Korea Society for Simulation',
	},
	papers: [
		{
			title: '카테터 제조 공정 재작업 운영 개선을 위한 DEVS 기반 자동화 Inline Rework Loop 설계 및 시뮬레이션',
			authors: ['김준우', '조상규', '이관영', '원홍인', '서경민'],
		},
		{
			title: '이기종 AMR 시뮬레이션을 위한 AAS 기반 입력 파라미터 및 시나리오 표준화',
			authors: ['이임석', '홍제국', '조상규', '서경민'],
		},
		{
			title: 'Unity 기반 AMR·로봇팔 복합 생산라인 시뮬레이션 및 공정 성능 분석',
			authors: ['최승우', '조상규', '이관영', '원홍인', '서경민'],
		},
	],
};

export const nslPublications = 'https://nsl.hanyang.ac.kr/paper';
