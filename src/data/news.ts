import type { Lang } from '../i18n/ui';

/** One news entry. `date` is 'YYYY-MM', or 'YYYY' when the month is unknown. List newest first. */
export interface NewsItem {
	date: string;
	text: Record<Lang, string>;
}

export const news: NewsItem[] = [
	{
		date: '2026-06',
		text: {
			en: 'Gave an oral presentation on hierarchical DEVS modeling for team-based collaboration of heterogeneous AMRs at the KIIE 2026 Spring Conference (Gyeongju).',
			ko: '대한산업공학회 2026 춘계공동학술대회(경주)에서 이기종 AMR의 팀 기반 협업 운영을 위한 계층적 DEVS 모델링 연구를 구두 발표했습니다.',
			ja: '大韓産業工学会 2026年春季共同学術大会(慶州)で、異種AMRのチーム協調運用のための階層的DEVSモデリングについて口頭発表しました。',
			zh: '在大韩产业工学会 2026 春季联合学术大会(庆州)上口头报告了面向异构 AMR 团队协同运营的分层 DEVS 建模研究。',
		},
	},
	{
		date: '2026-03',
		text: {
			en: 'Joined an LG Electronics project on advancing virtual commissioning and developing validation simulation modules.',
			ko: 'LG전자 「Virtual Commissioning 기술 고도화 및 검증 시뮬레이션 모듈 개발」 과제에 참여하기 시작했습니다.',
			ja: 'LGエレクトロニクスのバーチャルコミッショニング技術高度化および検証シミュレーションモジュール開発プロジェクトに参加しました。',
			zh: '开始参与 LG电子"虚拟调试技术升级与验证仿真模块开发"项目。',
		},
	},
	{
		date: '2026-02',
		text: {
			en: 'Gave an oral presentation comparing standalone and interoperated simulators for catheter production-line cycle-time analysis at the KSCDE 2026 Winter Conference (Pyeongchang).',
			ko: '한국CDE학회 2026 동계학술대회(평창)에서 카테터 생산라인 Cycle Time 분석을 위한 단독·연동형 시뮬레이터 구현 방식 비교 연구를 구두 발표했습니다.',
			ja: '韓国CDE学会 2026年冬季学術大会(平昌)で、カテーテル生産ラインのサイクルタイム分析における単独型・連動型シミュレータの比較について口頭発表しました。',
			zh: '在韩国CDE学会 2026 冬季学术大会(平昌)上口头报告了用于导管生产线节拍时间分析的独立式与联动式仿真器比较研究。',
		},
	},
	{
		date: '2026',
		text: {
			en: 'Won the Bronze Prize at the 2026 Industrial AI Fusion AI Hackathon.',
			ko: '2026 산업인공지능 Fusion AI 해커톤에서 동상을 수상했습니다.',
			ja: '2026 産業人工知能 Fusion AI ハッカソンで銅賞を受賞しました。',
			zh: '在 2026 产业人工智能 Fusion AI 黑客马拉松中荣获铜奖。',
		},
	},
	{
		date: '2026',
		text: {
			en: 'Paper on a DEVS-based automated inline rework loop for catheter manufacturing published in the Journal of the Korea Society for Simulation (vol. 35, no. 2).',
			ko: '카테터 제조 공정의 DEVS 기반 자동화 Inline Rework Loop 설계 연구가 한국시뮬레이션학회 논문지(35권 2호)에 게재되었습니다.',
			ja: 'カテーテル製造工程のDEVSベース自動インラインリワークループに関する論文が韓国シミュレーション学会論文誌(第35巻第2号)に掲載されました。',
			zh: '关于导管制造工艺中基于 DEVS 的自动化在线返工回路的论文发表于《韩国仿真学会论文志》(第35卷第2期)。',
		},
	},
	{
		date: '2025-12',
		text: {
			en: 'Received an Honorable Mention in the Undergraduate Paper Competition at the KSS 2025 Fall Conference.',
			ko: '한국시뮬레이션학회 2025 추계학술대회 학부생 논문 경진대회에서 가작을 수상했습니다.',
			ja: '韓国シミュレーション学会 2025年秋季学術大会の学部生論文コンテストで佳作を受賞しました。',
			zh: '在韩国仿真学会 2025 秋季学术大会本科生论文竞赛中获得佳作奖。',
		},
	},
	{
		date: '2025-12',
		text: {
			en: 'Co-authored an oral presentation on Unity-based simulation of an AMR and robot-arm production line at the KSS 2025 Fall Conference (Seoul).',
			ko: '한국시뮬레이션학회 2025 추계학술대회(서울)에서 Unity 기반 AMR·로봇팔 복합 생산라인 시뮬레이션 연구가 구두 발표되었습니다(공동 저자).',
			ja: '韓国シミュレーション学会 2025年秋季学術大会(ソウル)で、UnityベースのAMR・ロボットアーム複合生産ラインシミュレーションに関する共著研究が口頭発表されました。',
			zh: '作为合著者，在韩国仿真学会 2025 秋季学术大会(首尔)上口头报告了基于 Unity 的 AMR 与机械臂复合生产线仿真研究。',
		},
	},
	{
		date: '2025-09',
		text: {
			en: 'Joined a KITECH project on production-line cycle-time analysis and output monitoring (through Dec. 2025).',
			ko: 'KITECH 「생산라인 CT 분석 및 생산량 모니터링 시스템」 과제에 참여했습니다(~2025.12).',
			ja: 'KITECHの生産ラインCT分析および生産量モニタリングシステムのプロジェクトに参加しました(〜2025年12月)。',
			zh: '参与 KITECH"生产线节拍时间分析与产量监测系统"项目(至 2025 年 12 月)。',
		},
	},
	{
		date: '2025-07',
		text: {
			en: "Began a co-op internship at KITECH's Autonomous Manufacturing & Process R&D Department, developing cloud-based APS for small and medium-sized manufacturers (through Dec. 2025).",
			ko: 'KITECH(한국생산기술연구원)에서 현장실습(Co-op)을 시작해 중소 제조기업을 위한 클라우드 기반 APS 개발에 참여했습니다(~2025.12).',
			ja: 'KITECH(韓国生産技術研究院)でコープ実習を開始し、中小製造業向けクラウド型APSの開発に参加しました(〜2025年12月)。',
			zh: '在 KITECH(韩国生产技术研究院)开始 Co-op 实习，参与面向中小制造企业的云端 APS 开发(至 2025 年 12 月)。',
		},
	},
	{
		date: '2025-06',
		text: {
			en: 'Gave an oral presentation proposing a DEVS-based simulation model for heterogeneous AMR collaboration across manufacturing processes at the KORMS 2025 Spring Conference (Jeju).',
			ko: '한국경영과학회 2025 춘계공동학술대회(제주)에서 제조 공정 간 이기종 AMR 협업을 위한 DEVS 기반 시뮬레이션 모델 설계를 구두 발표했습니다.',
			ja: '韓国経営科学会 2025年春季共同学術大会(済州)で、製造工程間の異種AMR協調のためのDEVSベースシミュレーションモデル設計について口頭発表しました。',
			zh: '在韩国经营科学会 2025 春季联合学术大会(济州)上口头报告了面向跨制造工序异构 AMR 协同的基于 DEVS 的仿真模型设计。',
		},
	},
	{
		date: '2025-04',
		text: {
			en: 'Joined the KEIT national R&D project on a Software Defined Factory (SDF) platform for real-time response in manufacturing and logistics.',
			ko: 'KEIT 「제조생산물류 현장의 실시간 대응을 위한 소프트웨어기반 제조(SDF) 플랫폼 기술 개발」 과제에 참여하기 시작했습니다.',
			ja: '製造・物流現場のリアルタイム対応のためのソフトウェア定義工場(SDF)プラットフォーム技術開発(KEIT 国家R&D)に参加しました。',
			zh: '开始参与 KEIT 国家研发项目"面向制造生产物流现场实时响应的软件定义工厂(SDF)平台技术开发"。',
		},
	},
	{
		date: '2025-03',
		text: {
			en: 'Started the M.S. program in Industrial & Management Engineering at Hanyang University and joined the Next Simulation Lab.',
			ko: '한양대학교 산업경영공학과 석사과정에 입학해 차세대시뮬레이션연구실에 합류했습니다.',
			ja: '漢陽大学校 産業経営工学科 修士課程に入学し、Next Simulation Labに加わりました。',
			zh: '进入汉阳大学产业经营工学专业攻读硕士，加入 Next Simulation Lab。',
		},
	},
	{
		date: '2024',
		text: {
			en: 'Won the Bronze Prize at the university Creative Capstone Design Competition.',
			ko: '교내 창의적 종합설계 경진대회에서 동상을 수상했습니다.',
			ja: '学内の創意的総合設計コンテストで銅賞を受賞しました。',
			zh: '在校内创意综合设计竞赛中荣获铜奖。',
		},
	},
];
