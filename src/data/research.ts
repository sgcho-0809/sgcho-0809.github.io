import type { Localized, Ref } from './types';

export interface ResearchTopic {
	id: string;
	title: Localized;
	question: Localized;
	body: Localized;
	results?: Localized;
	refs: Ref[];
}

export const research: ResearchTopic[] = [
	{
		id: 'mrta',
		title: {
			en: 'Multi-Robot Task Allocation',
			ko: '이기종 로봇의 작업 할당',
			ja: '異種ロボットのタスク割当',
			zh: '异构机器人任务分配',
		},
		question: {
			en: 'When should a robot leave one team to help another?',
			ko: '로봇은 언제 팀을 바꾸는 것이 좋을까?',
			ja: 'ロボットはいつチームを離れ、別の作業を手伝うべきか？',
			zh: '机器人何时应离队去支援其他任务？',
		},
		body: {
			en: 'A mobile manipulator can load a part and leave while another robot transports it. I split each job into loading, transport, unloading, and return. I measured how much time this freed for other jobs and how long teams had to wait for assistance at unloading.',
			ko: '물건을 집는 로봇팔은 상하차 때 필요하지만 운반 내내 따라갈 필요는 없습니다. 작업을 적재, 이송, 하역, 복귀로 나누고 각 단계에서 필요한 로봇만 합류하도록 설계했습니다. 이때 다른 주문을 처리할 여유가 얼마나 생기는지, 하역 때 다시 모이느라 얼마나 기다리는지 함께 측정했습니다.',
			ja: '積み込みを終えた移動マニピュレータは、搬送中に別の作業を支援できます。作業を積載、搬送、荷降ろし、帰還に分け、他の注文に使える時間と、荷降ろし時に再合流を待つ時間を測りました。',
			zh: '移动机械臂完成装载后，可以在其他机器人运输货物时处理新订单。我把任务分成装载、运输、卸载和返回四个阶段，同时衡量释放的作业时间和卸载时重新集结的等待成本。',
		},
		results: {
			en: 'Across three fleet configurations and 21 order sets per configuration, forming teams by subtask reduced mean lead time by about 16–21% compared with keeping one team per task. Support robots spent more time traveling and waiting to rejoin.',
			ko: '로봇 구성 3종에 각각 21개 주문 세트를 적용했습니다. 작업 전체에 같은 팀을 배정할 때보다 단계별로 팀을 재구성할 때 평균 리드타임이 약 16~21% 짧았습니다. 다만 지원 로봇이 다시 합류하기 위해 이동하거나 대기하는 시간은 늘었습니다.',
			ja: '3種類のロボット構成で各21組の注文をシミュレーションしました。作業全体で同じチームを維持する場合に比べ、工程ごとの再編成で平均リードタイムは約16～21%短縮しました。一方、支援ロボットの再合流に伴う移動・待機時間は増えました。',
			zh: '在三种机器人配置下分别测试 21 组订单。与整项任务沿用同一团队相比，按子任务重新组队使平均提前期缩短约 16% 至 21%，但支援机器人的重新集结行程和等待时间有所增加。',
		},
		refs: [
			{ page: 'publications', id: 'thesis' },
			{ page: 'projects', id: 'sdf' },
		],
	},
	{
		id: 'commissioning',
		title: {
			en: 'Digital Twins & Virtual Commissioning',
			ko: '디지털 트윈과 가상시운전',
			ja: 'デジタルツインと仮想試運転',
			zh: '数字孪生与虚拟调试',
		},
		question: {
			en: 'When a controller reports completion, has the equipment reached its target?',
			ko: '제어 명령이 끝났을 때 설비도 목표 위치에 도달했을까?',
			ja: '制御が完了したとき、設備は目標位置に達しているか？',
			zh: '控制器报告完成时，设备是否已到位？',
		},
		body: {
			en: 'I map axes, positions, and signals from control specifications to a 3D equipment model. I inspect the simulated state to check whether a robot arm reached its target pose or a conveyor moved in the intended direction.',
			ko: '설비 제어 명세와 3D 모델의 축, 위치, 신호를 연결합니다. 생성된 코드가 명령을 처리하면 시뮬레이터의 실제 상태를 읽어 로봇팔이 목표 자세에 도달했는지, 컨베이어가 설계한 방향으로 움직였는지 확인합니다.',
			ja: '制御仕様の軸、位置、信号を3Dモデルに対応付けます。シミュレータの状態を読み取り、ロボットアームの姿勢やコンベヤの移動方向を確認します。',
			zh: '我将控制规范中的轴、位置和信号映射到三维模型，再读取仿真状态，检查机械臂是否达到目标姿态、输送机是否按设计方向运行。',
		},
		refs: [{ page: 'projects', id: 'vc' }],
	},
	{
		id: 'line-analysis',
		title: {
			en: 'Production Line Performance',
			ko: '생산라인 성능 분석',
			ja: '生産ラインの性能分析',
			zh: '产线性能分析',
		},
		question: {
			en: 'Where did a part wait when cycle time increased?',
			ko: '생산 시간이 길어졌다면 제품은 어디서 기다렸을까?',
			ja: 'サイクルタイムが延びたとき、製品はどこで待っていたか？',
			zh: '生产周期变长时，产品在哪个环节等待？',
		},
		body: {
			en: 'I separate each part’s cycle time into processing, transport, and waiting. I locate delays in the event log, then replay that same run in Unity to see which machines and robots were busy.',
			ko: '제품별 투입과 출고 사이의 시간을 가공, 이송, 대기로 나눕니다. 대기가 길어진 구간을 이벤트 로그에서 찾고, 동일한 기록을 Unity에서 재생해 당시 설비와 로봇이 어떤 작업을 하고 있었는지 확인합니다.',
			ja: '投入から出荷までを加工、搬送、待機に分けます。ログから待ち時間の長い区間を探し、同じ記録をUnityで再生して設備とロボットの稼働状況を確認します。',
			zh: '我将从投料到出货的时间分为加工、搬运和等待，在事件日志中定位延误，再用 Unity 回放同一次仿真，查看当时哪些设备和机器人正在作业。',
		},
		refs: [
			{ page: 'projects', id: 'catheter' },
			{ page: 'publications', id: 'inline-rework' },
		],
	},
];
