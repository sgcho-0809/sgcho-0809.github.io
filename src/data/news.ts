import type { Lang } from '../i18n/ui';
import type { Ref } from './types';

/** One news entry. `date` is 'YYYY-MM', or 'YYYY' when the month is unknown. List newest first. */
export interface NewsItem {
	date: string;
	text: Record<Lang, string>;
	/** Optional card on another page with the full story. */
	ref?: Ref;
}

export const news: NewsItem[] = [
	{
		date: '2026-12',
		text: {
			en: 'Presented and passed the defense of my M.S. thesis, "Hierarchical Multi-Robot Task Allocation Framework for Heterogeneous AMR Collaboration in Manufacturing Logistics: Performance Evaluation by Team Composition and Control Structure."',
			ko: '석사학위논문 「제조물류 환경에서 이기종 AMR 협업을 위한 계층형 다중 로봇 작업 할당 프레임워크: 팀 구성과 제어 구조에 따른 성능 평가」 발표를 마치고 심사를 통과했습니다.',
			ja: '修士論文「製造物流環境における異種AMR協調のための階層型マルチロボットタスク割当フレームワーク：チーム構成と制御構造による性能評価」の発表を終え、審査に合格しました。',
			zh: '完成硕士学位论文《面向制造物流环境中异构 AMR 协同的分层多机器人任务分配框架：基于团队构成与控制结构的性能评估》的答辩并通过审查。',
		},
	},
	{
		date: '2026-12',
		text: {
			en: 'I connected three TETRA-DSV-M mobile robots to a single control station in the lab and integrated them with a simulation.',
			ko: '실험실의 TETRA-DSV-M 자율이동로봇 3대를 한 PC에서 관제하고 시뮬레이션과 연동했습니다.',
			ja: '研究室の自律移動ロボットTETRA-DSV-M 3台を1台のPCで管理し、シミュレーションと連携させました。',
			zh: '我在实验室通过一台电脑集中管理三台 TETRA-DSV-M 自主移动机器人，并将其与仿真系统连接。',
		},
		ref: { page: 'projects', id: 'fleet' },
	},
	{
		date: '2026-11',
		text: {
			en: 'Our lab’s virtual commissioning platform, VC Studio, was selected for the Silver Award in the University Division of the CDE DX Awards 2026. The ceremony is scheduled for January 28, 2027.',
			ko: '연구실에서 개발한 가상시운전 플랫폼 VC Studio가 한국CDE학회 CDE DX Awards 2026 대학 부문 은상에 선정됐습니다. 시상식은 2027년 1월 28일로 예정돼 있습니다.',
			ja: '研究室で開発した仮想試運転プラットフォーム「VC Studio」がCDE DX Awards 2026の大学部門で銀賞に選ばれました。授賞式は2027年1月28日の予定です。',
			zh: '实验室开发的虚拟调试平台 VC Studio 入选 CDE DX Awards 2026 大学组银奖。颁奖仪式定于 2027 年 1 月 28 日举行。',
		},
		ref: { page: 'projects', id: 'vc' },
	},
	{
		date: '2026-08',
		text: {
			en: 'Won the Bronze Prize at the 2026 Industrial AI Fusion AI Hackathon.',
			ko: '2026 산업인공지능 Fusion AI 해커톤에서 동상을 수상했습니다.',
			ja: '2026 産業人工知能 Fusion AI ハッカソンで銅賞を受賞しました。',
			zh: '在 2026 产业人工智能 Fusion AI 黑客马拉松中荣获铜奖。',
		},
	},
	{
		date: '2026-06',
		text: {
			en: 'Gave an oral presentation on hierarchical DEVS modeling for team-based collaboration of heterogeneous AMRs at the 2026 Joint Spring Conference of the Korea Society for Simulation (Gyeongju).',
			ko: '한국시뮬레이션학회 2026 춘계공동학술대회(경주)에서 이기종 AMR의 팀 기반 협업 운영을 위한 계층적 DEVS 모델링 연구를 구두 발표했습니다.',
			ja: '韓国シミュレーション学会 2026年春季共同学術大会(慶州)で、異種AMRのチーム協調運用のための階層的DEVSモデリングについて口頭発表しました。',
			zh: '在韩国仿真学会 2026 春季联合学术大会(庆州)上口头报告了面向异构 AMR 团队协同运营的分层 DEVS 建模研究。',
		},
		ref: { page: 'publications', id: 'amr-2026' },
	},
	{
		date: '2026-06',
		text: {
			en: 'Our study of inline rework in catheter production appeared in the Journal of the Korea Society for Simulation, 35(2), 13–23.',
			ko: '카테터 검사 직후 재작업품을 생산라인에 다시 투입하는 방식을 분석한 공동연구가 한국시뮬레이션학회 논문지 35권 2호에 게재됐습니다.',
			ja: 'カテーテルの検査直後に再加工品をラインへ戻す方式を分析した共著論文が、韓国シミュレーション学会論文誌第35巻第2号に掲載されました。',
			zh: '我们关于导管生产中在线返工流程的合作论文发表于《韩国仿真学会论文集》第 35 卷第 2 期。',
		},
		ref: { page: 'publications', id: 'inline-rework' },
	},
	{
		date: '2026-04',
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
		ref: { page: 'publications', id: 'cde-2026' },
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
		date: '2025-06',
		text: {
			en: 'Gave an oral presentation proposing a DEVS-based simulation model for heterogeneous AMR collaboration across manufacturing processes at the 2025 Joint Spring Conference of the Korea Society for Simulation (Jeju).',
			ko: '한국시뮬레이션학회 2025 춘계공동학술대회(제주)에서 제조 공정 간 이기종 AMR 협업을 위한 DEVS 기반 시뮬레이션 모델 설계를 구두 발표했습니다.',
			ja: '韓国シミュレーション学会 2025年春季共同学術大会(済州)で、製造工程間の異種AMR協調のためのDEVSベースシミュレーションモデル設計について口頭発表しました。',
			zh: '在韩国仿真学会 2025 春季联合学术大会(济州)上口头报告了面向跨制造工序异构 AMR 协同的基于 DEVS 的仿真模型设计。',
		},
		ref: { page: 'publications', id: 'amr-2025' },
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
		date: '2024-07',
		text: {
			en: "Began a co-op internship at KITECH's Autonomous Manufacturing & Process R&D Department, developing cloud-based APS for small and medium-sized manufacturers (through Dec. 2024).",
			ko: 'KITECH(한국생산기술연구원)에서 현장실습(Co-op)을 시작해 중소 제조기업을 위한 클라우드 기반 APS 개발에 참여했습니다(~2024.12).',
			ja: 'KITECH(韓国生産技術研究院)でコープ実習を開始し、中小製造業向けクラウド型APSの開発に参加しました(〜2024年12月)。',
			zh: '在 KITECH(韩国生产技术研究院)开始 Co-op 实习，参与面向中小制造企业的云端 APS 开发(至 2024 年 12 月)。',
		},
	},
	{
		date: '2024-06',
		text: {
			en: 'Won the Bronze Prize at the university Creative Capstone Design Competition.',
			ko: '교내 창의적 종합설계 경진대회에서 동상을 수상했습니다.',
			ja: '学内の創意的総合設計コンテストで銅賞を受賞しました。',
			zh: '在校内创意综合设计竞赛中荣获铜奖。',
		},
	},
];
