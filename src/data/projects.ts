import type { Localized, Ref } from './types';

export interface Project {
	id: string;
	/** Featured projects come first; the rest are lab setup and internship work. */
	featured: boolean;
	org: Localized;
	/** Dates of my own participation. With `ongoing`, "– Present" follows. */
	period: string;
	ongoing?: boolean;
	tech: string[];
	title: Localized;
	summary: Localized;
	/** Featured projects split contribution and outcome; smaller ones combine them in `details`. */
	contribution?: Localized;
	outcome?: Localized;
	details?: Localized;
	refs: Ref[];
}

export const projects: Project[] = [
	{
		id: 'vc',
		featured: true,
		org: { en: 'LG Electronics', ko: 'LG전자', ja: 'LG電子', zh: 'LG 电子' },
		period: '2026.04 – 2026.11',
		tech: ['NVIDIA Isaac Sim', 'OpenUSD', 'Python', 'Markdown', 'TCP/IP'],
		title: {
			en: 'Generating and Testing Control Code for Virtual Commissioning',
			ko: '제어 명세 기반 가상시운전 자동화',
			ja: '制御仕様に基づく仮想試運転の自動化',
			zh: '基于控制规范的虚拟调试自动化',
		},
		summary: {
			en: 'In a joint project with LG Electronics, I built a workflow that turns equipment specifications into executable control code and tests it on virtual equipment.',
			ko: 'LG전자 생산기술원과 함께 제조설비의 제어 명세에서 실행 코드를 생성하고 가상 장비에서 검증하는 과정을 구축했습니다.',
			ja: 'LG電子との共同研究で、設備の制御仕様からコードを生成し、仮想設備で検証する仕組みを構築しました。',
			zh: '在与 LG 电子的合作项目中，我搭建了从设备控制规范生成代码并在虚拟设备上验证的流程。',
		},
		contribution: {
			en: 'Each equipment change required manual edits to axis directions and signals. I mapped Machine Control Chart (MCC) data to USD models and documented function calls and state checks in Markdown for an AI agent that generated control code.',
			ko: '장비가 바뀔 때마다 개발자가 축 방향과 신호를 코드에 다시 입력해야 했습니다. Machine Control Chart(MCC)의 장비 정보를 USD 모델에 연결하고, 명령별 함수와 상태 확인 규칙을 Markdown 명세로 정리해 AI 에이전트가 제어 코드를 생성하도록 했습니다.',
			ja: '設備変更のたびに手入力していた軸方向と信号を、Machine Control Chart（MCC）からUSDモデルに対応付けました。関数と状態確認の規則をMarkdownで記述し、AIエージェントによるコード生成に利用しました。',
			zh: '设备变更时，开发人员需要重新录入轴方向和信号。我将 Machine Control Chart（MCC）数据映射至 USD 模型，用 Markdown 描述函数调用和状态检查规则，供 AI 智能体生成控制代码。',
		},
		outcome: {
			en: 'I added automated checks for mismatches between function signatures and calls. I then sent commands from an external server and verified robot arm and conveyor motion in Isaac Sim.',
			ko: '함수 정의와 호출 인자가 다른 오류를 잡는 자동 검사를 추가했습니다. 외부 서버의 명령을 Isaac Sim에 전달한 뒤 로봇팔과 컨베이어의 동작을 확인했습니다.',
			ja: '関数定義と呼び出し引数の不一致を自動検出し、外部サーバーの指令でロボットアームとコンベヤの動作をIsaac Sim上で確認しました。',
			zh: '我加入自动检查，发现函数定义与调用参数不一致的问题，并通过外部服务器发送指令，在 Isaac Sim 中验证机械臂和输送机的动作。',
		},
		refs: [{ page: 'research', id: 'commissioning' }],
	},
	{
		id: 'sdf',
		featured: true,
		org: {
			en: 'KEIT / Software Defined Factory',
			ko: 'KEIT / Software Defined Factory',
			ja: 'KEIT / Software Defined Factory',
			zh: 'KEIT / Software Defined Factory',
		},
		period: '2025.04',
		ongoing: true,
		tech: ['DEVS', 'Python', 'NVIDIA Isaac Sim', 'PhysX', 'PostgreSQL'],
		title: {
			en: 'Coordinating Heterogeneous Robots for Material Handling',
			ko: '이기종 이동로봇의 협업 이송 시뮬레이션',
			ja: '異種移動ロボットによる協調搬送',
			zh: '异构移动机器人的协同搬运仿真',
		},
		summary: {
			en: 'I modeled how robots with different capabilities and payload limits move parts between workstations in railcar frame production.',
			ko: '철도차량 프레임 생산공정에서 기능과 적재 용량이 다른 로봇들이 부품을 함께 옮기는 과정을 모델링했습니다.',
			ja: '鉄道車両フレームの生産工程で、機能と積載能力の異なるロボットが部品を協調搬送する流れをモデル化しました。',
			zh: '我模拟了轨道车辆车架生产中，不同功能和载重能力的机器人如何协作完成工序间搬运。',
		},
		contribution: {
			en: 'I modeled how a fleet management system (FMS) assigns jobs using process states and robot availability. I built the baseline DEVS simulator and a map editor for the work area.',
			ko: '로봇 관제 시스템(FMS)이 공정 상태와 가용 로봇을 확인해 임무를 배분하도록 DEVS 모델을 설계했습니다. 기준 시뮬레이터와 작업장 지도를 편집하는 도구를 구현했습니다.',
			ja: '工程の状態とロボットの空き状況に基づく車両管理システム（FMS）の割当処理をモデル化し、DEVSシミュレータとマップエディタを開発しました。',
			zh: '我用 DEVS 建模车队管理系统（FMS）如何依据工序状态和机器人可用性分配任务，并开发了基准仿真器和地图编辑器。',
		},
		outcome: {
			en: 'I reproduced leader–follower travel, pick-and-place operations, and pallet transport in Isaac Sim to check which robot had to finish before the next step could begin.',
			ko: 'Isaac Sim에서 선도 로봇과 추종 로봇의 이동, 부품 집기와 배치, 팔레트 이송을 재현했습니다. 각 단계에서 어느 로봇의 작업이 끝나야 다음 단계가 시작되는지 확인했습니다.',
			ja: 'Isaac Simで追従走行、部品の把持と配置、パレット搬送を再現し、次工程に進むための完了条件を確認しました。',
			zh: '在 Isaac Sim 中复现领航跟随、抓取放置和托盘运输，检查每一步需要哪些机器人先完成作业。',
		},
		refs: [
			{ page: 'research', id: 'mrta' },
			{ page: 'publications', id: 'amr-2026' },
		],
	},
	{
		id: 'catheter',
		featured: true,
		org: { en: 'KITECH', ko: 'KITECH', ja: 'KITECH', zh: 'KITECH' },
		period: '2025.09 – 2025.12',
		tech: ['DEVS', 'Unity', 'C#', 'Python', 'PostgreSQL', 'JSON'],
		title: {
			en: 'Cycle Time Analysis for a Catheter Production Line',
			ko: '카테터 생산라인의 사이클 타임 분석',
			ja: 'カテーテル生産ラインのサイクルタイム分析',
			zh: '导管生产线周期分析',
		},
		summary: {
			en: 'I helped build a simulation to estimate output and identify where machines and mobile robots would wait for each other before the line was installed.',
			ko: '카테터 생산라인을 구축하기 전에 설비와 이송 로봇이 서로 기다리는 구간을 찾고, 생산량을 비교할 수 있는 시뮬레이션 환경을 개발했습니다.',
			ja: 'ラインの立ち上げ前に、設備と搬送ロボットの間で発生する待ち時間を特定し、生産量を比較できる環境を開発しました。',
			zh: '在产线建设前，我参与开发仿真环境，用于估算产量并找出设备与搬运机器人相互等待的环节。',
		},
		contribution: {
			en: 'I designed the top-level DEVS model and built the Unity layout, selected equipment and robot arm models, and a KPI dashboard. I compared standalone DEVS, standalone Unity, and Unity replay of DEVS logs under normal, congested, and disrupted conditions.',
			ko: 'DEVS 상위 모델을 설계하고 Unity에서 공정 레이아웃, 일부 설비와 로봇팔, 성과지표 대시보드를 구현했습니다. 정상, 혼잡, 교란 조건에서 DEVS 단독, Unity 단독, DEVS 로그를 Unity에서 재생하는 방식을 비교했습니다.',
			ja: 'DEVS上位モデルを設計し、Unityでレイアウト、設備とアームの一部、指標ダッシュボードを実装しました。通常、混雑、外乱の条件でDEVS単独、Unity単独、ログ再生を比較しました。',
			zh: '我设计了 DEVS 顶层模型，并在 Unity 中实现布局、部分设备、机械臂和指标看板。在正常、拥堵和扰动条件下比较了 DEVS 独立运行、Unity 独立运行和日志回放三种方式。',
		},
		outcome: {
			en: 'Running experiments in DEVS and replaying the same events in Unity let us explain queues using the exact run that produced the reported metrics.',
			ko: '반복 실험은 DEVS로 수행하고, 혼잡이 발생한 시점의 기록은 Unity에서 다시 볼 수 있게 했습니다. 지표를 계산한 실행 기록으로 대기 원인을 설명할 수 있었습니다.',
			ja: 'DEVSの実験ログをUnityで再生し、指標の計算に使った実行記録から待ち行列の原因を説明できるようにしました。',
			zh: '用 DEVS 批量实验，在 Unity 中回放同一批事件，使指标计算和排队原因分析使用同一份运行记录。',
		},
		refs: [
			{ page: 'research', id: 'line-analysis' },
			{ page: 'publications', id: 'cde-2026' },
			{ page: 'publications', id: 'inline-rework' },
		],
	},
	{
		id: 'fleet',
		featured: false,
		org: {
			en: 'Next Simulation Lab',
			ko: '차세대시뮬레이션연구실',
			ja: 'Next Simulation Lab',
			zh: 'Next Simulation Lab',
		},
		period: '2026.12',
		tech: ['TETRA-DSV-M × 3', 'Python', 'Wi-Fi'],
		title: {
			en: 'Connecting Three Physical AMRs to a Simulation',
			ko: '실물 AMR 3대 관제와 시뮬레이션 연동',
			ja: '実機AMR 3台の管理とシミュレーション連携',
			zh: '三台实体 AMR 的集中管理与仿真联动',
		},
		summary: {
			en: 'I set up a single control station for three mobile robots in the lab.',
			ko: '한 대의 PC에서 실험실 이동로봇 3대를 함께 관제하는 환경을 구축했습니다.',
			ja: '研究室の移動ロボット3台を1台のPCで管理できる環境を構築しました。',
			zh: '我搭建了由一台电脑管理实验室三台移动机器人的环境。',
		},
		details: {
			en: 'I connected the PC to all three robots over a shared wireless network and integrated the control station with the simulation.',
			ko: '공유 무선망에서 PC와 각 로봇을 연결하고 관제 환경을 시뮬레이션과 연동했습니다.',
			ja: '共通の無線ネットワークで各ロボットをPCに接続し、管理環境をシミュレーションと連携させました。',
			zh: '通过同一无线网络连接电脑和三台机器人，并将管理系统与仿真环境对接。',
		},
		refs: [],
	},
	{
		id: 'aps',
		featured: false,
		org: { en: 'KITECH Co-op', ko: 'KITECH 현장실습', ja: 'KITECH 実習', zh: 'KITECH 实习' },
		period: '2024.07 – 2024.12',
		tech: ['Advanced Planning and Scheduling (APS)', 'Python', 'A3C'],
		title: {
			en: 'Scheduling Jobs Across Parallel Machines',
			ko: '병렬 설비의 작업 배분과 생산계획',
			ja: '並列設備への作業割当と生産計画',
			zh: '并行设备的任务分配与生产计划',
		},
		summary: {
			en: 'I studied why queues formed at a subset of machines capable of doing the same work.',
			ko: '같은 작업을 처리할 수 있는 여러 설비 중 일부에 대기열이 집중되는 문제를 분석했습니다.',
			ja: '同じ作業ができる設備の一部に待ち行列が集中する原因を分析しました。',
			zh: '我分析了具备相同加工能力的设备为何只有部分出现任务积压。',
		},
		details: {
			en: 'I modeled processing times and job sequences, implemented an A3C reinforcement learning policy with rewards for productivity and on-time delivery, and compared it with the existing dispatch policy under different operating conditions.',
			ko: '설비별 처리시간과 작업 순서를 모델링했습니다. 생산성과 납기 준수율을 보상에 반영한 A3C 강화학습 알고리즘을 구현하고, 운영 조건을 바꿔 가며 기존 배분 방식과 비교했습니다.',
			ja: '処理時間と作業順序をモデル化し、生産性と納期遵守率を報酬に反映した強化学習手法A3Cを実装しました。運用条件を変えて従来の割当方法と比較しました。',
			zh: '对处理时间和任务顺序建模，实现以生产效率和准时交付率为奖励依据的 A3C 强化学习策略，并在不同运行条件下与原有派工策略比较。',
		},
		refs: [],
	},
];
