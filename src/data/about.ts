import type { Localized, Ref } from './types';

export interface TimelineItem {
	period: string;
	text: Localized;
}

export const advisor: Localized = {
	en: 'Prof. Kyung-Min Seo',
	ko: '서경민 교수',
	ja: 'Kyung-Min Seo 教授',
	zh: 'Kyung-Min Seo 教授',
};

/** The first entry is the M.S. program; the About page adds the lab, advisor, and thesis link to it. */
export const education: TimelineItem[] = [
	{
		period: '2025.03 – 2027.02',
		text: {
			en: 'M.S. in Industrial and Management Engineering, Hanyang University, expected February 2027',
			ko: '한양대학교 산업경영공학과 석사과정, 2027년 2월 졸업 예정',
			ja: '漢陽大学 産業経営工学科 修士課程、2027年2月修了予定',
			zh: '汉阳大学产业经营工学系，预计 2027 年 2 月获硕士学位',
		},
	},
	{
		period: '2021.03 – 2025.02',
		text: {
			en: 'B.S. in Industrial and Management Engineering, Hanyang University ERICA',
			ko: '한양대학교 ERICA 산업경영공학과 학사',
			ja: '漢陽大学 ERICA 産業経営工学科 学士',
			zh: '汉阳大学 ERICA 校区产业经营工学系，学士',
		},
	},
];

export const experience: TimelineItem[] = [
	{
		period: '2024.07 – 2024.12',
		text: {
			en: 'Research intern, Korea Institute of Industrial Technology (KITECH). I studied job allocation across parallel machines for a cloud-based planning and scheduling service for small and medium-sized manufacturers.',
			ko: '한국생산기술연구원 자율형제조공정연구부문 현장실습. 중소 제조기업용 클라우드 생산계획 시스템에서 병렬 설비의 작업 배분을 연구했습니다.',
			ja: '韓国生産技術研究院（KITECH）での実習。中小製造業向けのクラウド型生産計画システムで、並列設備への作業配分を研究しました。',
			zh: '韩国生产技术研究院（KITECH）实习。参与面向中小制造企业的云端生产计划项目，研究并行设备的任务分配。',
		},
	},
	{
		period: '2023.03 – 2023.12',
		text: {
			en: 'President, 6SIGMA, Hanyang University ERICA. I led weekly statistics and machine learning sessions and organized team projects and a seminar using KAMP manufacturing data.',
			ko: '한양대학교 ERICA 데이터 분석 학회 6SIGMA 회장. 매주 통계와 머신러닝 스터디를 운영하고, KAMP 제조 데이터를 활용한 팀 프로젝트와 결과 발표회를 기획했습니다.',
			ja: '漢陽大学 ERICAのデータ分析サークル6SIGMA代表。統計と機械学習の勉強会を毎週開き、KAMPの製造データを使ったチーム研究と発表会を企画しました。',
			zh: '汉阳大学 ERICA 数据分析社团 6SIGMA 会长。组织每周统计与机器学习研讨，并策划基于 KAMP 制造数据的团队项目和成果展示。',
		},
	},
];

export const awards: TimelineItem[] = [
	{
		period: '2026.11',
		text: {
			en: 'NSL team selected for the Silver Award, University Division, CDE DX Awards 2026, for VC Studio, a virtual commissioning platform',
			ko: '한국CDE학회 CDE DX Awards 2026 대학 부문 은상 선정. NSL 팀의 제조설비 가상시운전 플랫폼 VC Studio',
			ja: 'CDE DX Awards 2026 大学部門でNSLの仮想試運転プラットフォーム「VC Studio」が銀賞に選出',
			zh: 'NSL 团队凭虚拟调试平台 VC Studio 入选 CDE DX Awards 2026 大学组银奖',
		},
	},
	{
		period: '2026.08',
		text: {
			en: 'Bronze, Industrial AI Fusion AI Hackathon. I built the sensor data pipeline and TCP interface for AMDR, a mobile robot that travels to areas with high humidity.',
			ko: '산업인공지능 Fusion AI 해커톤 동상. 습도에 따라 이동하는 제습 로봇 AMDR의 센서 데이터 저장과 TCP 통신을 구현했습니다.',
			ja: '産業人工知能 Fusion AI ハッカソン銅賞。自律移動型除湿ロボットAMDRの湿度データ保存とTCP通信を担当しました。',
			zh: '产业人工智能 Fusion AI 黑客松铜奖。负责自主移动除湿机器人 AMDR 的湿度数据存储和 TCP 通信。',
		},
	},
	{
		period: '2024.06',
		text: {
			en: 'Bronze, Hanyang University ERICA Creative Capstone Design Competition. I designed the enclosure for a walking aid and trained a YOLOv7 model to detect hazards such as bicycles and stairs.',
			ko: '한양대학교 ERICA 교내 창의적 종합설계 경진대회 동상. 보행 보조 기기의 프레임을 설계하고 YOLOv7으로 자전거와 계단 등 보행 위험 요소를 인식하는 모델을 학습했습니다.',
			ja: '漢陽大学 ERICA 創意総合設計コンテスト銅賞。歩行支援機器の筐体を設計し、自転車や階段を検知するYOLOv7モデルを学習させました。',
			zh: '汉阳大学 ERICA 创意综合设计竞赛铜奖。设计助行设备外壳，并训练 YOLOv7 模型识别自行车、楼梯等潜在危险。',
		},
	},
];

export interface Skill {
	name: string;
	use: Localized;
	ref: Ref;
}

export const skills: Skill[] = [
	{
		name: 'Python, DEVS',
		use: {
			en: 'Model order flow and robot state transitions',
			ko: '주문 흐름과 로봇 상태 전이 모델링',
			ja: '注文フローとロボットの状態遷移のモデル化',
			zh: '订单流与机器人状态转移建模',
		},
		ref: { page: 'projects', id: 'sdf' },
	},
	{
		name: 'NVIDIA Isaac Sim, OpenUSD',
		use: {
			en: 'Map equipment attributes and test control logic',
			ko: '설비 속성 매핑과 제어 동작 검증',
			ja: '設備属性の対応付けと動作検証',
			zh: '设备属性映射与控制验证',
		},
		ref: { page: 'projects', id: 'vc' },
	},
	{
		name: 'Unity, C#',
		use: {
			en: 'Replay events in 3D to trace bottlenecks',
			ko: '공정 이벤트를 3D로 재생하고 병목 추적',
			ja: '3D再生によるボトルネックの特定',
			zh: '三维回放与瓶颈定位',
		},
		ref: { page: 'projects', id: 'catheter' },
	},
	{
		name: 'PostgreSQL, JSON',
		use: {
			en: 'Store event logs and prepare replay data',
			ko: '시뮬레이션 로그 저장과 재생 데이터 구성',
			ja: 'ログの保存と再生データの作成',
			zh: '日志存储与回放数据处理',
		},
		ref: { page: 'projects', id: 'catheter' },
	},
	{
		name: 'A3C',
		use: {
			en: 'Compare dispatch policies for parallel machines',
			ko: '병렬 설비의 작업 배분 정책 비교',
			ja: '並列設備の作業割当方策の比較',
			zh: '并行设备派工策略比较',
		},
		ref: { page: 'projects', id: 'aps' },
	},
	{
		name: 'TCP/IP, Python',
		use: {
			en: 'Connect external commands to simulated equipment feedback',
			ko: '외부 제어 명령과 가상 장비의 응답 연동',
			ja: '外部指令と仮想設備の応答の連携',
			zh: '外部指令与虚拟设备反馈对接',
		},
		ref: { page: 'projects', id: 'vc' },
	},
];
