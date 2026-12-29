/* 五征青小贮 —— 产品展示与问答机器人（纯前端，知识来源于产品宣传册） */

const PRODUCTS = [
  {
    id: '4qz-2600',
    model: '4QZ-2600',
    name: '4QZ-2600 青饲料收获机',
    category: '青饲料收获机',
    categoryKey: 'harvester',
    image: 'assets/products/product-1.png',
    tag: '中小地块 · 一机多用',
    desc: '大容量自卸料仓，五联喂入与对辊籽粒破碎，适配多种青贮作物。',
    highlights: [
      '适用于中小地块高效收获，配备大容量自卸料仓，可灵活适应复杂地形。',
      '五联喂入机构 + 对辊式籽粒破碎，破碎率高、切碎质量好。',
      '可收获全株玉米、牧草、甘蔗、高粱等多种作物，实现一机多用。'
    ],
    pills: [['割幅', '2600 mm'], ['功率', '235 kW'], ['整机质量', '8160 kg'], ['作业速度', '2–8 km/h']],
    params: [
      ['型号', '4QZ-2600'], ['形式', '自走式'],
      ['工作状态外形尺寸（长×宽×高）', '7320 × 2775 × 5500 mm'],
      ['运输状态外形尺寸（长×宽×高）', '7320 × 2775 × 3700 mm'],
      ['整机质量', '8160 kg'], ['配套发动机额定功率', '235 kW'],
      ['配套发动机额定转速', '2200 r/min'], ['割幅', '2600 mm'],
      ['作物收集割台型式', '直切割台'], ['割台切割器型式', '圆盘式割刀'],
      ['喂入机构型式', '喂入辊'], ['喂入机构数量', '5'],
      ['秸秆切碎机构型式', '滚筒式'], ['籽粒破碎机构型式', '对辊式'],
      ['驾驶室型式', '普通驾驶室'], ['驱动方式', '液压驱动'],
      ['制动器型式', '盘式'], ['导向轮轮距', '1900 mm'],
      ['导向轮胎规格', '12.5/80-18'], ['驱动轮轮距', '1870 mm'],
      ['驱动轮胎规格', '480/70R24'], ['轴距', '2600 mm'],
      ['作业速度范围', '2–8 km/h'], ['设计切段长度', '17 mm']
    ]
  },
  {
    id: '4qz-m2600',
    model: '4QZ-M2600',
    name: '4QZ-M2600 青饲料收获打捆一体机',
    category: '收获打捆一体机',
    categoryKey: 'harvester-baler',
    image: 'assets/products/product-2.png',
    tag: '收获 + 打捆 一次完成',
    desc: '国内首创青贮收获打捆一体化，收割、切碎、籽粒破碎、打捆同步作业。',
    highlights: [
      '国内首创青饲料收获打捆一体化作业，收割、切碎、籽粒破碎、打捆一次完成。',
      '高密度圆捆锁住营养，减少营养流失，锁水保鲜效果好。',
      '打捆后 3 分钟内即可完成包膜，保障青贮品质和营养价值。'
    ],
    pills: [['工作幅宽', '2600 mm'], ['功率', '235 kW'], ['整机质量', '8100 kg'], ['青贮捆重量', '500 kg']],
    params: [
      ['型号', '4QZ-M2600'], ['结构型式', '自走式'],
      ['运输状态外形尺寸（长×宽×高）', '7500 × 2775 × 3400 mm'],
      ['工作状态外形尺寸（长×宽×高）', '7500 × 2775 × 3600 mm'],
      ['整机质量', '8100 kg'], ['配套发动机额定功率', '235 kW'],
      ['配套发动机额定转速', '2200 r/min'], ['工作幅宽', '2600 mm'],
      ['割台型式', '直切割台'], ['割台切割器型式', '圆盘式割刀'],
      ['喂入机构型式', '喂入辊'], ['秸秆切碎机构型式', '滚筒式'],
      ['籽粒破碎机构型式', '对辊式'], ['喂入机构数量', '5'],
      ['驾驶室型式', '普通驾驶室'], ['变速方式', '手动变速'],
      ['驱动方式', '液压驱动'], ['成捆机构型式', '辊杠式'],
      ['青贮捆宽度', '850 mm'], ['青贮捆直径', '1000 mm'],
      ['青贮捆重量', '500 kg'], ['作业速度', '2–8 km/h'],
      ['轴距', '2830 mm'], ['设计切段长度', '17 mm'],
      ['导向轮轮距', '1730 mm'], ['导向轮胎规格', '11.2-20'],
      ['驱动轮轮距', '1700 mm'], ['驱动轮胎规格', '15-24']
    ]
  },
  {
    id: '4qm-1200',
    model: '4QM-1200',
    name: '4QM-1200 青饲料包膜机',
    category: '青饲料包膜机',
    categoryKey: 'wrapper',
    image: 'assets/products/product-3.png',
    tag: '三点悬挂 · 自动包膜',
    desc: '配套 4QZ-M30 / 4QZ-M2600 使用可实现快速包膜锁鲜，三点悬挂、电控液压，操作简便。',
    highlights: [
      '配套 4QZ-M30 / 4QZ-M2600 使用，可实现快速包膜锁鲜。',
      '三点悬挂式设计，方便移动和作业；采用电控液压技术，自动化程度高、操作轻松方便。',
      '适合直径 900–1200 mm、高度 850–1000 mm 的圆捆。'
    ],
    pills: [['适合圆捆直径', '900–1200 mm'], ['膜宽度', '500 mm'], ['膜卷数量', '2 卷'], ['整机重量', '620 kg']],
    params: [
      ['型号', '4QM-1200'], ['全长', '2600 mm'], ['全宽', '1800 mm'],
      ['全高', '2200 mm'], ['重量', '620 kg'],
      ['适合圆捆尺寸', '直径 900–1200 mm，高度 850–1000 mm'],
      ['适合圆捆重量', '≤ 800 kg'], ['膜宽度', '500 mm'],
      ['膜卷数量', '2'], ['控制装置', '自动'],
      ['配套动力（PS）', '宣传册未标注'], ['工作电压', '12 V'],
      ['工作流量', '30 L/min']
    ]
  },
  {
    id: '4qm-1200-self',
    model: '4QM-1200自走式',
    name: '4QM-1200 自走式包膜机',
    shortName: '自走式包膜机',
    category: '青饲料包膜机',
    categoryKey: 'wrapper',
    image: 'assets/products/product-8.png',
    tag: '自走式 · 快速包膜锁鲜',
    desc: '搭配 4QZ-M30 / 4QZ-M2600 使用可实现快速包膜锁鲜，电控液压、自动化程度高。',
    highlights: [
      '自走式包膜机，搭配 4QZ-M30 / 4QZ-M2600 使用，实现快速包膜锁鲜。',
      '采用电控液压技术，自动化程度高，操作轻松方便。',
      '膜架回转半径 1300 mm，适用直径 900–1200 mm、长度 850–1000 mm 圆捆。'
    ],
    pills: [['整机尺寸', '6250×1900×2630 mm'], ['额定载重', '3500 kg'], ['发动机功率', '36.8 kW'], ['排放标准', '非道路国四']],
    params: [
      ['型号名称', '4QM-1200（自走式）'], ['整机外形尺寸（长×宽×高）', '6250×1900×2630 mm'],
      ['额定载重量', '3500 kg'], ['配套发动机额定功率', '36.8 kW'],
      ['排放标准', '非道路国四'], ['卸载高度', '2800 mm'],
      ['轴距', '1900 mm'], ['轮距', '1600 mm'],
      ['轮胎规格', '20.5/70-16'], ['最大爬坡能力', '28°'],
      ['膜架回转半径', '1300 mm'], ['膜架数量', '2'],
      ['适用草捆直径范围', '900~1200 mm'], ['适用草捆长度范围', '850~1000 mm']
    ]
  },
  {
    id: '4qz-350',
    model: '4QZ-350',
    name: '4QZ-350 青饲料收获机',
    category: '青饲料收获机',
    categoryKey: 'harvester',
    image: 'assets/products/product-4.png',
    tag: '大幅宽 · 高效收割',
    desc: '四杆浮动喂入、四档可调切段长度，对辊籽粒破碎，适合跨区作业。',
    highlights: [
      '适用于中型及以上规模收获作业，四杆浮动喂入，适应不同地区作业需求。',
      '四档可调切段长度，搭配对辊式籽粒破碎，实现高效、高质量收获。',
      '作业速度 3–10 km/h，适合高产量畜牧业养殖。'
    ],
    pills: [['割幅', '3500 mm'], ['功率', '266 kW'], ['整机质量', '—'], ['设计切段长度', '10/16/23/29 mm']],
    params: [
      ['型号', '4QZ-350'], ['形式', '自走式'],
      ['工作状态外形尺寸（长×宽×高）', '7550 × 3600 × 5500 mm'],
      ['运输状态外形尺寸（长×宽×高）', '7550 × 2670 × 3500 mm'],
      ['配套发动机额定功率', '266 kW'], ['配套发动机额定转速', '2200 r/min'],
      ['割幅', '3500 mm'], ['作物收集割台型式', '直切割台'],
      ['割台切割器型式', '圆盘式割刀'], ['喂入机构型式', '喂入辊'],
      ['喂入机构数量', '4'], ['秸秆切碎机构型式', '滚筒式'],
      ['籽粒破碎机构型式', '对辊式'], ['驾驶室型式', '普通驾驶室'],
      ['驱动方式', '液压驱动'], ['制动器型式', '盘式'],
      ['导向轮轮距', '2050 mm'], ['导向轮胎规格', '12.00-18'],
      ['驱动轮轮距', '2160 mm'], ['驱动轮胎规格', '23.1-26'],
      ['轴距', '2600 mm'], ['作业速度范围', '3–10 km/h'],
      ['设计切段长度', '10 / 16 / 23 / 29 mm']
    ]
  },
  {
    id: '4qz-450',
    model: '4QZ-450',
    name: '4QZ-450 青饲料收获机',
    category: '青饲料收获机',
    categoryKey: 'harvester',
    image: 'assets/products/product-5.png',
    tag: '4500 mm 割幅 · 高产能',
    desc: '大功率、宽割幅，四杆浮动喂入与四档切段，面向大规模连片作业。',
    highlights: [
      '适用于大型规模化收获作业，4500 mm 割幅与 353 kW 发动机提供高产能。',
      '四杆浮动喂入系统，四档可调切段长度，对辊籽粒破碎。',
      '作业速度 3–10 km/h，适合高密度种植与跨区作业。'
    ],
    pills: [['割幅', '4500 mm'], ['功率', '353 kW'], ['整机质量', '—'], ['设计切段长度', '10/16/23/29 mm']],
    params: [
      ['型号', '4QZ-450'], ['形式', '自走式'],
      ['工作状态外形尺寸（长×宽×高）', '7550 × 4600 × 5900 mm'],
      ['运输状态外形尺寸（长×宽×高）', '7550 × 2880 × 3500 mm'],
      ['配套发动机额定功率', '353 kW'], ['配套发动机额定转速', '2100 r/min'],
      ['割幅', '4500 mm'], ['作物收集割台型式', '直切割台'],
      ['割台切割器型式', '圆盘式割刀'], ['喂入机构型式', '喂入辊'],
      ['喂入机构数量', '4'], ['秸秆切碎机构型式', '滚筒式'],
      ['籽粒破碎机构型式', '对辊式'], ['驾驶室型式', '普通驾驶室'],
      ['驱动方式', '液压驱动'], ['制动器型式', '盘式'],
      ['导向轮轮距', '2050 mm'], ['导向轮胎规格', '12.00-18'],
      ['驱动轮轮距', '2160 mm'], ['驱动轮胎规格', '23.1-26'],
      ['轴距', '2600 mm'], ['作业速度范围', '3–10 km/h'],
      ['设计切段长度', '10 / 16 / 23 / 29 mm']
    ]
  },
  {
    id: '9ydb-100',
    model: '9YDB-100',
    name: '9YDB-100 打捆包膜一体机',
    category: '打捆包膜一体机',
    categoryKey: 'baler-wrapper',
    image: 'assets/products/product-6.png',
    tag: '牵引式 · 40–60 捆/小时',
    desc: '引进日本高强度打捆技术，圆捆成型与包膜一次完成，适合中型农场。',
    highlights: [
      '引进日本高强度打捆技术，采用喂入型圆捆机实现自动化作业。',
      '打捆、包膜一次完成，高密度打捆锁住营养，专用牧草膜阻隔空气与水分。',
      '作业效率 40–60 捆/小时，适合全株青贮、玉米秸秆与黄贮秸秆。'
    ],
    pills: [['作业效率', '40–60 捆/h'], ['圆捆尺寸', 'φ100×85 cm'], ['料仓容量', '2.7 m³'], ['机身重量', '3600 kg']],
    params: [
      ['型号', '9YDB-100'], ['机能', '圆捆打捆 + 包膜'],
      ['圆捆尺寸', 'φ100 × 85 cm'], ['圆捆重量', '约 400–500 kg'],
      ['全长', '6450 mm'], ['全宽', '2560 mm'], ['全高', '2620 mm'],
      ['机身重量', '3600 kg'], ['料仓容量', '2.7 m³'],
      ['轮胎尺寸', '10.0/75-15.3'], ['对接方式', '牵引杆式'],
      ['驱动方式', 'PTO 驱动（转速 400 min⁻¹）'],
      ['内膜宽度', '1050 mm'], ['膜宽度', '500 mm'],
      ['作业效率', '40–60 捆/h'], ['配套动力形式', '电动机或拖拉机'],
      ['配套动力范围', '37 kW（电动机）或 44.1–95.6 kW（拖拉机）']
    ]
  },
  {
    id: '4qym-1210',
    model: '4QYM-1210',
    name: '4QYM-1210 打捆包膜一体机',
    category: '打捆包膜一体机',
    categoryKey: 'baler-wrapper',
    image: 'assets/products/product-7.png',
    tag: '固定式 · 700–800 kg 大圆捆',
    desc: '大容量料仓、大圆捆成型，作业效率 40–60 捆/小时，面向中大型农场。',
    highlights: [
      '引进日本高强度打捆技术，圆捆成型与包膜自动化完成。',
      '圆捆尺寸 φ115×100 cm，单捆约 700–800 kg，适合规模化储存运输。',
      '4 m³ 料仓容量，作业效率 40–60 捆/小时，是中大型农场的理想选择。'
    ],
    pills: [['作业效率', '40–60 捆/h'], ['圆捆尺寸', 'φ115×100 cm'], ['料仓容量', '4 m³'], ['机身重量', '4980 kg']],
    params: [
      ['型号', '4QYM-1210'], ['机能', '圆捆打捆 + 包膜'],
      ['圆捆尺寸', 'φ115 × 100 cm'], ['圆捆重量', '约 700–800 kg'],
      ['全长', '10000 mm'], ['全宽', '3530 mm'], ['全高', '2280 mm'],
      ['机身重量', '4980 kg'], ['料仓容量', '4 m³'],
      ['轮胎尺寸', '16.5L-16.110PR'], ['挂接方式', '固定式'],
      ['驱动方式', 'PTO 驱动（转速 400 min⁻¹）'],
      ['内膜/网宽度', '1230 mm'], ['膜宽度', '500 mm'],
      ['作业效率', '40–60 捆/h'], ['配套动力形式', '电动机或拖拉机'],
      ['配套动力范围', '37 kW（电动机）或 44.1–95.6 kW（拖拉机）']
    ]
  }
];

const CATEGORY_LABELS = {
  all: '全部',
  harvester: '收获机',
  'harvester-baler': '收获打捆一体',
  'baler-wrapper': '打捆包膜一体',
  wrapper: '包膜机'
};

const MODEL_ALIASES = {
  '4qz-2600': '4QZ-2600', '4qz2600': '4QZ-2600', '2600收获机': '4QZ-2600',
  '4qz-m2600': '4QZ-M2600', '4qzm2600': '4QZ-M2600', 'm2600': '4QZ-M2600',
  '4qm-1200': '4QM-1200', '4qm1200': '4QM-1200', '1200包膜机': '4QM-1200',
  'lx6': '4QM-1200', 'lz6': '4QM-1200自走式', '4qm1200包膜机': '4QM-1200',
  '4qm-1200自走式': '4QM-1200自走式', '4qm1200自走式': '4QM-1200自走式', '自走式包膜机': '4QM-1200自走式', '1200自走式包膜机': '4QM-1200自走式',
  '4qz-350': '4QZ-350', '4qz350': '4QZ-350', '350收获机': '4QZ-350',
  'h350a': '4QZ-350', 'h350b': '4QZ-350', 'h350': '4QZ-350',
  '4qz-450': '4QZ-450', '4qz450': '4QZ-450', '450收获机': '4QZ-450',
  'h450': '4QZ-450', 'h450a': '4QZ-450',
  '9ydb-100': '9YDB-100', '9ydb100': '9YDB-100', 'ydb100': '9YDB-100',
  'r6': '9YDB-100', 'r6打捆包膜': '9YDB-100',
  '4qym-1210': '4QYM-1210', '4qym1210': '4QYM-1210', '1210打捆包膜': '4QYM-1210',
  'r8': '4QYM-1210', 'r8打捆包膜': '4QYM-1210',
  '4z-2600': '4QZ-2600', 'h260': '4QZ-2600', 'h260a': '4QZ-2600',
  'm260': '4QZ-M2600', 'm260a': '4QZ-M2600', 'm260包膜': '4QZ-M2600'
};

const EFFICIENCY_DATA = {
  '4QZ-M2600': '55–60 捆/小时，27.5–30 吨/小时（别名 M260A）',
  '4QZ-M2000': '40–45 捆/小时，20–22.5 吨/小时（别名 M220）',
  '4QZ-2600': '27.5–30 吨/小时（别名 H260A）',
  '4QZ-30A': '20–22.5 吨/小时（别名 H220）',
  '4QZ-350': '40–50 吨/小时（别名 H350A / H350B）',
  '4QZ-450': '50–60 吨/小时（别名 H450 / H450A）',
  '9YDB-100': '青贮 40–60 捆/20–30 吨每小时，黄贮 40–60 捆/13–20 吨每小时（别名 R6）',
  '4QYM-1210': '青贮 40–60 捆/32–96 吨每小时，黄贮 40–60 捆/21–32 吨每小时（别名 R8）',
  '4QM-1200': '55–60 捆/小时（别名 LX6）',
  '4QM-1200自走式': '与 4QZ-M30 / 4QZ-M2600 配套快速包膜锁鲜'
};

const PARAM_PATTERNS = [
  { key: ['割幅', '工作幅宽', '幅宽'], label: '割幅' },
  { key: ['功率', '额定功率', '多少千瓦', 'kw'], label: '配套发动机额定功率' },
  { key: ['重量', '整机质量', '多重'], label: '整机质量' },
  { key: ['作业速度', '速度范围', '时速'], label: '作业速度范围' },
  { key: ['切段长度', '切段', '切碎长度'], label: '设计切段长度' },
  { key: ['作业效率', '每小时', '多少捆', '效率'], label: '作业效率' },
  { key: ['圆捆尺寸', '圆捆直径', '捆尺寸'], label: '圆捆尺寸' },
  { key: ['圆捆重量', '捆重'], label: '圆捆重量' },
  { key: ['料仓', 'hopper'], label: '料仓容量' },
  { key: ['外形尺寸', '尺寸', '长宽高'], label: '外形尺寸' },
  { key: ['动力', '配套动力', '马力'], label: '配套动力' },
  { key: ['驱动方式', '驱动'], label: '驱动方式' },
  { key: ['喂入机构数量', '喂入辊数量'], label: '喂入机构数量' },
  { key: ['轴距'], label: '轴距' },
  { key: ['轮胎'], label: '轮胎规格' }
];

const FAQ = [
  {
    id: 'catalog',
    triggers: ['有哪些产品', '产品有哪些', '都有什么产品', '全部产品', '产品列表', '有哪些机型', '什么机型', '产品有哪些型号', '介绍一下产品'],
    products: [],
    answer: () => `目前平台收录 8 款五征青贮装备，按作业环节分为四类：
1）青饲料收获机：4QZ-2600、4QZ-350、4QZ-450；
2）青饲料收获打捆一体机：4QZ-M2600；
3）青饲料包膜机：4QM-1200（悬挂式）、4QM-1200自走式；
4）打捆包膜一体机：9YDB-100、4QYM-1210。
你可以直接说型号，我再给你详细参数。`
  },
  {
    id: 'recommend-small',
    triggers: ['中小地块', '小地块', '地块小', '零散地块', '小块地', '小型农场'],
    products: ['4QZ-2600'],
    answer: () => '中小地块建议关注 4QZ-2600：割幅 2600 mm，发动机功率 235 kW，配备大容量自卸料仓，五联喂入与对辊籽粒破碎，能收全株玉米、牧草、甘蔗、高粱等，一机多用且转场灵活。'
  },
  {
    id: 'recommend-large',
    triggers: ['大规模', '大面积', '大型农场', '连片', '规模化', '大农场', '高产能'],
    products: ['4QZ-450', '4QZ-350'],
    answer: () => '大规模连片作业优先看 4QZ-450（割幅 4500 mm、功率 353 kW），作业速度 3–10 km/h；如果地块略小或想控制投入，4QZ-350（割幅 3500 mm、功率 266 kW）也是合适选择。两款都支持四档切段长度与对辊籽粒破碎。'
  },
  {
    id: 'recommend-integrated',
    triggers: ['收获打捆一体', '收捆一体', '打捆一体', '一边收获一边打捆', '收割打捆', '收获打捆'],
    products: ['4QZ-M2600'],
    answer: () => '4QZ-M2600 是青饲料收获打捆一体机：工作幅宽 2600 mm、功率 235 kW，收割、切碎、籽粒破碎、打捆一次完成；成捆后 3 分钟内可完成包膜，青贮捆约 500 kg，适合想减少作业环节的用户。'
  },
  {
    id: 'wrapper-info',
    triggers: ['包膜机', '4qm-1200', '圆捆包膜', '包膜'],
    products: ['4QM-1200'],
    answer: () => '4QM-1200 有悬挂式和自走式两款包膜机。悬挂式配套 4QZ-M30 / 4QZ-M2600 使用，适合圆捆直径 900–1200 mm、高度 850–1000 mm，最大圆捆重量 ≤800 kg；膜宽 500 mm、2 卷膜，自动电控液压控制，宣传册未标注配套动力，工作电压 12 V、流量 30 L/min。自走式可与 4QZ-M30 / 4QZ-M2600 配套快速包膜锁鲜，额定载重 3500 kg、发动机 36.8 kW（非道路国四）。'
  },
  {
    id: 'baler-wrapper',
    triggers: ['打捆包膜一体', '打捆包膜机', '9ydb', '4qym', '圆捆打捆', '打捆包膜'],
    products: ['9YDB-100', '4QYM-1210'],
    answer: () => '两款打捆包膜一体机：9YDB-100 为牵引式，圆捆 φ100×85 cm、约 400–500 kg，效率 40–60 捆/h，适合中型农场；4QYM-1210 为固定式，圆捆 φ115×100 cm、约 700–800 kg，效率 40–60 捆/h，料仓 4 m³，更适合中大型农场。'
  },
  {
    id: 'price',
    triggers: ['多少钱', '价格', '报价', '费用', '售价', '便宜', '贵不贵'],
    products: [],
    answer: () => '宣传册里没有列价格，因为价格通常随配置、地区和服务方案变化。建议先登记需求（作物、面积、地区、关注机型），由客户经理给你准确报价。我可以帮你把需求记录下来。'
  },
  {
    id: 'contact',
    triggers: ['联系方式', '电话', '联系', '销售', '购买', '怎么买', '经销商', '下单'],
    products: [],
    answer: () => '这个演示平台没有公开销售电话。你可以点击页面上的“需求登记”，留下称呼、电话、地区和作业需求，客户经理即可据此对接具体配置与报价。'
  },
  {
    id: 'crops',
    triggers: ['适用作物', '能收什么', '作物', '玉米', '牧草', '甘蔗', '高粱', '全株玉米', '黄贮', '青贮'],
    products: [],
    answer: () => '收割类产品可收获全株玉米、牧草、甘蔗、高粱等作物；打捆包膜类产品适合全株青贮、玉米秸秆、黄贮秸秆等，便于储存、覆盖运输和长途运输。告诉我你的主要作物，我可以再帮你缩小机型范围。'
  },
  {
    id: 'power',
    triggers: ['动力', '马力', '功率', '配套动力', '多少千瓦'],
    products: [],
    answer: () => '动力需求因机型而异：4QZ-2600 为 235 kW，4QZ-M2600 为 235 kW，4QZ-350 为 266 kW，4QZ-450 为 353 kW。打捆包膜一体机可用电动机或拖拉机：9YDB-100 / 4QYM-1210 均为 37 kW 电动机或 44.1–95.6 kW 拖拉机；4QM-1200 悬挂式宣传册未标注配套动力，4QM-1200自走式 为 36.8 kW 发动机。'
  },
  {
    id: 'efficiency',
    triggers: ['效率', '作业速度', '每小时', '多少捆', '产能', '速度快不快'],
    products: [],
    answer: () => '收获机作业速度：4QZ-2600 / 4QZ-M2600 为 2–8 km/h，4QZ-350 / 4QZ-450 为 3–10 km/h。打捆包膜效率：9YDB-100 为 40–60 捆/h，4QYM-1210 为 40–60 捆/h。'
  },
  {
    id: 'cut-length',
    triggers: ['切段长度', '切段', '切碎长度', '几公分'],
    products: [],
    answer: () => '4QZ-2600 和 4QZ-M2600 的设计切段长度为 17 mm；4QZ-350 与 4QZ-450 提供 10 / 16 / 23 / 29 mm 四档可调，便于按饲喂需求选择。'
  },
  {
    id: 'drive',
    triggers: ['驱动方式', '液压驱动', '变速', '几驱'],
    products: [],
    answer: () => '自走式收获机（4QZ-2600 / 4QZ-M2600 / 4QZ-350 / 4QZ-450）均采用液压驱动，制动器为盘式；4QZ-M2600 变速方式为手动变速。9YDB-100 与 4QYM-1210 采用 PTO 驱动（转速 400 min⁻¹）。'
  },
  {
    id: 'difference',
    triggers: ['区别', '有什么不同', '对比', '哪个好', '差异'],
    products: [],
    answer: () => '简单区分：4QZ 系列只负责收获；4QZ-M2600 收获后直接成捆；4QM-1200 是单独包膜机；9YDB-100 / 4QYM-1210 则把打捆和包膜合在一台设备上。割幅从 2600 mm 到 4500 mm，功率从 235 kW 到 353 kW，可按地块规模选择。'
  },
  {
    id: 'maintenance',
    triggers: ['保养', '维护', '售后', '操作', '培训', '故障', '服务'],
    products: [],
    answer: () => '宣传册主要介绍产品卖点与参数，未列具体保养周期。一般建议按发动机与整机说明书进行日常清理、润滑和易损件检查；如果需要培训或售后安排，建议登记需求后与客户经理确认。'
  },
  {
    id: 'company',
    triggers: ['公司介绍', '五征高北', '事业部', '公司背景', '厂家', '谁生产的', 'Takakita', '高北农牧', '公司简介'],
    products: [],
    source: '来源：青贮对外宣传PPT第六版 / 五征青贮产品介绍V2 / 意向经销商产品介绍V3',
    answer: () => '山东五征高北农牧机械有限公司由山东五征集团有限公司与日本 Takakita 株式会社于 2016 年共同出资创建，主营青饲料收获机、青饲料收获打捆机、青饲料打捆包膜一体机等高端饲草收获加工装备及零部件的研发、制造、销售业务。公司率先提出鲜秸秆裹包装备解决方案，与甘肃广河客户共同打造的“高密度裹包青贮饲料机械化模式”入选农业农村部推介的典型案例。'
  },
  {
    id: 'what-silage',
    triggers: ['什么是青贮', '青贮是什么', '什么是黄贮', '黄贮是什么', '青贮黄贮区别', '青贮原理', '厌氧发酵'],
    products: [],
    source: '来源：意向经销商产品介绍V3 第3页',
    answer: () => '青贮：全株玉米、牧草等青绿饲料经切碎、填入、压实在窖中密封发酵后的饲料。黄贮：脱棒后的玉米秸秆经切碎、填入、压实在窖中密封发酵后的饲料。原理是在密封条件下，碳水化合物通过微生物厌氧发酵产生有机酸，使 pH 降到足以抑制腐败菌、霉菌活动的水平，从而长期保存饲料。'
  },
  {
    id: 'wrapped-silage',
    triggers: ['什么是裹包青贮', '裹包青贮', '裹包', '传统窖贮', '减少多少损耗', '喂养损耗'],
    products: [],
    source: '来源：意向经销商产品介绍V3 第4页',
    answer: () => '裹包青贮是一种新型青贮制作与储存技术：作物收割后用打捆机高密度压实打捆，再用拉伸膜裹包，创造厌氧发酵环境，保存营养价值。它不受场地限制、贮存期长、取喂方便、品质优良，还可以作为商品流通，比传统窖贮减少 20% 的喂养损耗。'
  },
  {
    id: 'what-machine',
    triggers: ['什么是青贮机', '青贮机是什么', '青饲料收获机是什么', '青贮机功能', '青贮机作用'],
    products: [],
    source: '来源：意向经销商产品介绍V3 第5页',
    answer: () => '青贮机又称青饲料收获机，是用于加工饲草和青贮的专用农机，可承担收割、切碎、籽粒破碎、打捆、包膜等多项功能，是现代化饲草加工的重要机械，广泛应用于家庭养殖、农业生产和农村合作社等领域。'
  },
  {
    id: 'aliases',
    triggers: ['别名', '其他名称', '型号别名', '型号对照', '叫什么型号', 'M260A是哪个型号', 'M220是哪个型号', 'R6是哪个型号', 'R8是哪个型号', 'LX6是哪个型号', '叫什么'],
    products: [],
    source: '来源：产品作业效率及其他知识.xlsx / 三份产品介绍PPT',
    answer: () => '常用别名对照：4QZ-M2600=M260A=M260；4QZ-M2000=M220；4QZ-2600=H260A；4QZ-30A=H220；4QZ-350=H350A/H350B；4QZ-450=H450/H450A；9YDB-100=R6；4QYM-1210=R8；4QM-1200=LX6。LX6 为悬挂式包膜机，LZ6 为自走式包膜机。'
  },
  {
    id: 'efficiency-table',
    triggers: ['作业效率表', '效率表', '每小时多少吨', '每小时多少捆', '产能表', '连续作业效率', '55-60捆', '40-45捆', '27.5-30吨', '20-22.5吨'],
    products: [],
    source: '来源：产品作业效率及其他知识.xlsx',
    answer: () => `按作业效率表：
· 4QZ-M2600（M260A）：55–60 捆/小时，27.5–30 吨/小时；
· 4QZ-M2000（M220）：40–45 捆/小时，20–22.5 吨/小时；
· 4QZ-2600（H260A）：27.5–30 吨/小时；
· 4QZ-30A（H220）：20–22.5 吨/小时；
· 4QZ-350（H350A）：40–50 吨/小时；
· 4QZ-450（H450）：50–60 吨/小时；
· 9YDB-100（R6）：青贮 40–60 捆/20–30 吨，黄贮 40–60 捆/13–20 吨；
· 4QYM-1210（R8）：青贮 40–60 捆/32–96 吨，黄贮 40–60 捆/21–32 吨；
· 4QM-1200（LX6）：55–60 捆/小时。`
  },
  {
    id: 'consumables',
    triggers: ['耗材', '青贮网', '捆草网', '打包网', '牧草膜', '裹包膜', '拉伸膜', '1050毫米', '1230毫米', '500毫米'],
    products: [],
    source: '来源：产品作业效率及其他知识.xlsx',
    answer: () => '耗材规格：1050 毫米青贮网（也叫捆草网、打包网）用于 4QZ-M2600、4QZ-M2000、9YDB-100；1230 毫米青贮网用于 4QYM-1210；500 毫米青贮拉伸膜（也叫裹包膜、牧草膜）用于 9YDB-100、4QYM-1210、4QM-1200。纯收割机型 4QZ-2600 / 4QZ-30A / 4QZ-350 / 4QZ-450 无耗材。'
  },
  {
    id: 'm-series',
    triggers: ['M系列', '收获打捆一体机优势', '细碎物料致密成型', '密度不均', '营养流失', '3分钟'],
    products: ['4QZ-M2600'],
    source: '来源：青贮对外宣传PPT第六版 第4页 / 五征青贮产品介绍V2 第8页',
    answer: () => 'M 系列是国内首创的收割打捆一体化设备，采用“细碎物料致密成型技术”，每捆密度高度一致且远超传统压窖水平，排出空气、创造厌氧发酵环境。作物在最佳状态被收割后立即切碎打捆，配合包膜最快 3 分钟完成从植株到密封发酵的转变。青贮捆直径 1 m、宽 0.85 m，裹包重量约 500 kg，饲料密度可达 750 kg/m³。配备 2.2/2.6 米圆盘割台、五辊联动喂入、16/20 片人字形切碎动刀、对辊籽粒破碎（破碎率 98% 以上），240/280/320 马力可选，最大作业效率 30 吨/小时，约 1 分钟 1 捆。'
  },
  {
    id: 'h-series',
    triggers: ['H系列', 'H220', 'H260A', 'H350B', 'H450A', '折叠割台', '四连杆浮动', '籽粒破碎'],
    products: ['4QZ-350', '4QZ-450'],
    source: '来源：青贮对外宣传PPT第六版 第5页 / 五征青贮产品介绍V2 第6-7页',
    answer: () => 'H 系列适用于中大型地块高效收获，可选 3.5 米/4.5 米折叠割台，采用四连杆浮动式喂入系统，切碎长度四级可调（10/16/23/29 mm），搭配对辊籽粒破碎装置，破碎率 98% 以上。抛料筒抛送距离可达 18 米、±95° 旋转；具备仿生自动磨刀、自动润滑、一键记忆等智能控制。H220 配 2.08 米圆盘割台、潍柴 240 马力、五辊喂入、5 立方米自卸料箱；H260A 配 2.6 米割台、玉柴 320 马力、机械四驱、20 片动刀。'
  },
  {
    id: 'r-series',
    triggers: ['R系列', 'R6', 'R8', '圆捆打捆包膜一体机优势', '高密度打捆', '露天存放'],
    products: ['9YDB-100', '4QYM-1210'],
    source: '来源：青贮对外宣传PPT第六版 第6页 / 五征青贮产品介绍V2 第9-10页',
    answer: () => 'R 系列引进日本高密度打捆技术，从圆捆成型到包膜全程自动化。R6 料仓 2.7 m³，圆捆 φ1 m × 0.85 m，约 500 kg，使用 0.5 m 牧草膜和 1.05 m 牧草网，30–40 捆/小时；R8 料仓 4 m³，圆捆 φ1.15 m × 1 m，约 800 kg，使用 0.5 m 牧草膜和 1.23 m 牧草网。密封包膜可阻隔空气与水分，外包装不破损时露天可存放 2–3 年，便于计量、运输和销售。动力可用 37 kW 电机或 60 马力以上拖拉机。'
  },
  {
    id: 'lx6-machine',
    triggers: ['LX6', 'LZ6', '悬挂式包膜机', '自走式包膜机', '包膜机优势', '包膜层数'],
    products: ['4QM-1200'],
    source: '来源：五征青贮产品介绍V2 第11页',
    answer: () => 'LX6 为悬挂式、LZ6 为自走式青饲料圆捆包膜机，可悬挂在拖拉机或装载机上，操作方便、移动灵活。采用电控液压技术，自动化程度高、作业速度恒定，可通过控制盒调整旋转圈数增减包膜层数。对应平台中的 4QM-1200（悬挂式）与 4QM-1200自走式 两款包膜机，悬挂式作业效率 55–60 捆/小时。'
  },
  {
    id: 'working-modes',
    triggers: ['作业模式', '收割打捆包膜流程', '散料', '压窖发酵', '工作流程', '怎么作业'],
    products: [],
    source: '来源：五征青贮产品介绍V2 第13-15页 / 意向经销商产品介绍V3 第8、10、12页',
    answer: () => '主要有三种作业模式：1）M220/M260 在田间完成收割—切碎—打捆，再配 LX6/LZ6 包膜，省去压窖；2）H220/H260A/H350B/H450A 先收割成散料，由 R6/R8 再打捆包膜，适合分体灵活作业；3）茎穗兼收机收获秸秆散料，R6/R8 完成黄贮打捆包膜。'
  },
  {
    id: 'more-crops',
    triggers: ['能收哪些作物', '作物种类', '柠条', '燕麦', '狼尾草', '苜蓿', '棉花秸秆', '皇竹草', '鲜食玉米', '甘蔗'],
    products: [],
    source: '来源：五征青贮产品介绍V2 第12页',
    answer: () => '可选择三款割台收割多种作物，包括玉米、高粱、甘蔗、苜蓿、狼尾草、皇竹草、燕麦、柠条、棉花秸秆等；也可处理全株青贮、玉米秸秆黄贮、鲜食玉米尾料等。'
  },
  {
    id: 'profit-h',
    triggers: ['H350A收益', 'H450收益', '收割毛收入', '加工费', '一天多少钱', '收入', '利润'],
    products: ['4QZ-350', '4QZ-450'],
    source: '来源：意向经销商产品介绍V3 第8页',
    answer: () => 'H350A/H450 作业模式：全株玉米制成散料，一天毛收入约 16000–20000 元（收割费 40 元/吨，效率 400–500 吨/天），油耗人工成本约 5000 元，利润约 11000–15000 元/天。由拉料车运到奶牛场压窖发酵，2–3 个月开窖饲喂。'
  },
  {
    id: 'profit-h-small',
    triggers: ['H220收益', 'H260A收益', 'H220利润', 'H260A利润', '4QZ-30A收益', '4QZ-2600收益'],
    products: ['4QZ-2600'],
    source: '来源：产品作业效率及其他知识.xlsx / 意向经销商产品介绍V3 第8页',
    answer: () => '资料中没有给出 H220（4QZ-30A）和 H260A（4QZ-2600）的单独收益测算。可参考的是：H220 作业效率 20–22.5 吨/小时，H260A 为 27.5–30 吨/小时；同系列 H350A/H450 的参考收益为一天毛收入约 16000–20000 元、利润约 11000–15000 元/天（按 40 元/吨收割费、400–500 吨/天测算）。具体收益取决于作业量、收费和油耗人工成本。'
  },
  {
    id: 'profit-m',
    triggers: ['M220利润', 'M260A利润', '一捆利润', '一天利润'],
    products: ['4QZ-M2600'],
    source: '来源：意向经销商产品介绍V3 第10页',
    answer: () => 'M 系列全株玉米作业模式：加工费 60 元/捆，利润 30 元/捆。M220 一天作业 300–400 捆，日利润 9000–12000 元；M260A 一天作业 400–500 捆，日利润 12000–15000 元。省去压窖成本，方便存放，发酵后即开即喂。'
  },
  {
    id: 'profit-r',
    triggers: ['R6利润', 'R8利润', '一包利润', '包膜利润', '纯收入'],
    products: ['9YDB-100', '4QYM-1210'],
    source: '来源：意向经销商产品介绍V3 第12页',
    answer: () => 'R 系列打捆包膜作业模式：R6 一包纯利润 15 元，一天 300–400 包，日纯收入 4500–6000 元；R8 一包纯利润 20 元，一天 300–400 包，日纯收入 6000–8000 元。可处理青贮散料、黄贮散料、鲜食玉米尾料，省去压窖成本，发酵后即开即喂。'
  },
  {
    id: 'cases',
    triggers: ['典型案例', '案例', '广河', '曲沃', '攸县', '满喜', '蔬而康'],
    products: [],
    source: '来源：青贮对外宣传PPT第六版 第7-9页',
    answer: () => '典型案例：甘肃广河县政府引进 65 台青贮设备，年种植粮改饲玉米超 20 万亩，每亩比售玉米增收 400 余元，带动 1.8 万农户；山西曲沃满喜公司 16 台设备，用 R6 打造年储 15 万吨黄贮基地；湖南攸县蔬而康公司 5 台 H 系列设备，流转 1.5 万亩、带动 20 余户农户，青贮饲料销往多省并与温氏、皇氏、南山乳业等建立供货关系。'
  }
];

/* ---------- Utilities ---------- */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));
const normalize = (s) => String(s || '').toLowerCase().replace(/[\s，。！？、；：,.!?;:（）()【】\[\]“”"'-]/g, '');

function detectModel(text) {
  const q = normalize(text);
  const keys = Object.keys(MODEL_ALIASES).sort((a, b) => b.length - a.length);
  for (const key of keys) {
    if (q.includes(key)) return MODEL_ALIASES[key];
  }
  return null;
}

function getProduct(model) {
  return PRODUCTS.find((p) => p.model === model) || null;
}

function productOverview(product) {
  return `${product.name}｜${product.tag}
${product.desc}
核心亮点：
${product.highlights.map((h, i) => `${i + 1}. ${h}`).join('\n')}
关键参数：${product.pills.map((p) => `${p[0]} ${p[1]}`).join('；')}。`;
}

function answerParam(product, query) {
  const q = normalize(query);
  let matchedLabel = null;
  for (const pattern of PARAM_PATTERNS) {
    if (pattern.key.some((k) => q.includes(normalize(k)))) {
      matchedLabel = pattern.label;
      break;
    }
  }
  if (!matchedLabel) return null;

  let row = product.params.find(([label]) => normalize(label).includes(normalize(matchedLabel)));
  if (!row && matchedLabel === '割幅') {
    row = product.params.find(([label]) => label.includes('工作幅宽'));
  }
  if (!row && matchedLabel === '外形尺寸') {
    row = product.params.find(([label]) => label.includes('外形尺寸'));
  }
  if (!row && matchedLabel === '配套动力') {
    row = product.params.find(([label]) => label.includes('配套动力范围')) || product.params.find(([label]) => label.includes('配套动力'));
  }
  if (!row && matchedLabel === '轮胎规格') {
    row = product.params.find(([label]) => label.includes('轮胎规格') || label.includes('轮胎尺寸'));
  }
  if (!row) return null;
  return `${product.model} 的${row[0]}：${row[1]}。`;
}

function findBestFaq(q, model) {
  let best = null;
  let bestScore = 0;
  for (const item of FAQ) {
    let score = 0;
    for (const trigger of item.triggers) {
      const t = normalize(trigger);
      if (t && q.includes(t)) score += Math.max(2, t.length * 2);
    }
    if (model && item.products.includes(model)) score += 8;
    if (score > bestScore) {
      bestScore = score;
      best = item;
    }
  }
  return { item: best, score: bestScore };
}

function getAnswer(rawQuery) {
  const query = String(rawQuery || '').trim();
  const q = normalize(query);
  const model = detectModel(query);

  if (model) {
    const product = getProduct(model);
    if (product) {
      if (/效率|每小时|多少捆|多少吨|产能/.test(q) && EFFICIENCY_DATA[model]) {
        return {
          text: `${product.model} 的作业效率：${EFFICIENCY_DATA[model]}。`,
          source: '来源：产品作业效率及其他知识.xlsx'
        };
      }
      const paramAnswer = answerParam(product, query);
      if (paramAnswer) return { text: paramAnswer, source: `来源：${product.name} · 基本参数表` };
      const modelFaq = findBestFaq(q, model);
      if (modelFaq.item && modelFaq.score >= 6) {
        return { text: modelFaq.item.answer(), source: modelFaq.item.source || '来源：五征青贮机械宣传册' };
      }
      return { text: productOverview(product), source: `来源：${product.name} · 产品卖点 / 基本参数表` };
    }
  }

  const matched = findBestFaq(q, model);
  if (matched.item && matched.score >= 4) {
    return { text: matched.item.answer(), source: matched.item.source || '来源：五征青贮机械宣传册' };
  }

  return {
    text: '这个问题我暂时没在资料库里找到明确答案。你可以问我：产品有哪些、某型号参数、作业效率与耗材、机型别名、作业模式、收益测算、典型案例、价格与购买方式等。也可以点“需求登记”，让客户经理进一步为你说明。',
    source: '知识范围：产品宣传册、作业效率表及三份产品介绍PPT'
  };
}

/* ---------- Product rendering ---------- */
function renderProducts(filter = 'all') {
  const grid = $('#productGrid');
  grid.innerHTML = '';
  const list = filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.categoryKey === filter);
  list.forEach((p) => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `
      <div class="product-media">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        <span class="product-category">${p.category}</span>
      </div>
      <div class="product-content">
        <div class="product-model">${p.model}</div>
        <h3>${p.shortName || p.name.replace(p.model + ' ', '')}</h3>
        <p class="product-desc">${p.desc}</p>
        <div class="spec-row">
          ${p.pills.slice(0, 3).map((s) => `<span class="spec-pill"><b>${s[0]}</b> ${s[1]}</span>`).join('')}
        </div>
        <div class="product-actions">
          <button class="btn btn-ghost" data-detail="${p.id}">查看详情</button>
          <button class="btn btn-outline" data-ask="介绍一下${p.model}">问青小贮</button>
        </div>
      </div>`;
    grid.appendChild(card);
  });
}

function buildFilters() {
  const wrap = $('#productFilters');
  wrap.innerHTML = '';
  Object.entries(CATEGORY_LABELS).forEach(([key, label]) => {
    const btn = document.createElement('button');
    btn.className = 'filter' + (key === 'all' ? ' active' : '');
    btn.dataset.filter = key;
    btn.textContent = label;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', key === 'all' ? 'true' : 'false');
    wrap.appendChild(btn);
  });
}

function openProductModal(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  const body = $('#productModalBody');
  body.innerHTML = `
    <div class="detail-head">
      <div>
        <span class="section-kicker">${p.category}</span>
        <h2>${p.name}</h2>
        <p>${p.tag}</p>
        <p>${p.desc}</p>
        <div class="detail-actions">
          <button class="btn btn-primary" data-ask="介绍一下${p.model}">咨询这款机型</button>
          <button class="btn btn-outline" data-open-lead>登记需求</button>
        </div>
      </div>
      <img src="${p.image}" alt="${p.name}" />
    </div>
    <h3 class="detail-section-title">产品卖点</h3>
    <ul class="sell-points">${p.highlights.map((h) => `<li>${h}</li>`).join('')}</ul>
    <h3 class="detail-section-title">基本参数</h3>
    <table class="param-table">
      <tbody>${p.params.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('')}</tbody>
    </table>`;
  $('#productModal').classList.add('open');
  $('#productModal').setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal(el) {
  el.classList.remove('open');
  el.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

/* ---------- Chat ---------- */
const QUICK_QUESTIONS = ['有哪些产品？', '帮我推荐机型', '4QZ-450 割幅多少？', '打捆包膜效率', '多少钱？'];

function appendMessage(role, text) {
  const wrap = $('#chatMessages');
  const msg = document.createElement('div');
  msg.className = 'msg ' + role;
  const avatar = role === 'bot' ? '<span class="msg-avatar">青</span>' : '';
  msg.innerHTML = `${avatar}<div class="msg-bubble">${escapeHtml(text)}</div>`;
  wrap.appendChild(msg);
  wrap.scrollTop = wrap.scrollHeight;
}

function escapeHtml(s) {
  return String(s).replace(/[&<>'"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[c]));
}

function sendQuestion(question) {
  const text = String(question || '').trim();
  if (!text) return;
  appendMessage('user', text);
  $('#chatInput').value = '';
  const pending = document.createElement('div');
  pending.className = 'msg bot';
  pending.innerHTML = '<span class="msg-avatar">青</span><div class="msg-bubble">正在查阅产品手册…</div>';
  $('#chatMessages').appendChild(pending);
  $('#chatMessages').scrollTop = $('#chatMessages').scrollHeight;
  setTimeout(() => {
    pending.remove();
    const ans = getAnswer(text);
    appendMessage('bot', ans.text, ans.source);
    if (/多少钱|价格|报价|购买|销售|联系/.test(text)) {
      const hint = document.createElement('div');
      hint.className = 'msg bot';
      hint.innerHTML = '<span class="msg-avatar">青</span><div class="msg-bubble">需要我打开“需求登记”表单吗？<br><button class="text-link" data-open-lead style="margin-top:6px">打开登记表单 →</button></div>';
      $('#chatMessages').appendChild(hint);
      $('#chatMessages').scrollTop = $('#chatMessages').scrollHeight;
    }
  }, 380);
}

function openChat(prefill) {
  $('#chatPanel').classList.add('open');
  $('#chatPanel').setAttribute('aria-hidden', 'false');
  $('#chatLauncher').setAttribute('aria-expanded', 'true');
  if (prefill) {
    $('#chatInput').value = prefill;
    sendQuestion(prefill);
  } else {
    setTimeout(() => $('#chatInput').focus(), 120);
  }
}

function closeChat() {
  $('#chatPanel').classList.remove('open');
  $('#chatPanel').setAttribute('aria-hidden', 'true');
  $('#chatLauncher').setAttribute('aria-expanded', 'false');
}

function initChat() {
  appendMessage('bot', '你好，我是青小贮。我已学习产品宣传册、作业效率表和三份产品介绍资料，可以回答产品参数、作业效率、耗材规格、机型别名、作业模式、收益测算和典型案例等问题。你也可以直接告诉我地块和作物，我帮你选型。');
  const quick = $('#quickQuestions');
  QUICK_QUESTIONS.forEach((q) => {
    const b = document.createElement('button');
    b.className = 'quick-chip';
    b.textContent = q;
    b.addEventListener('click', () => sendQuestion(q));
    quick.appendChild(b);
  });
  $('#chatForm').addEventListener('submit', (e) => {
    e.preventDefault();
    sendQuestion($('#chatInput').value);
  });
  $('#chatLauncher').addEventListener('click', () => {
    if ($('#chatPanel').classList.contains('open')) closeChat(); else openChat();
  });
  $('#chatMinimize').addEventListener('click', closeChat);
  ['#openChatFromHeader', '#openChatFromHero', '#openChatFromScenarios', '#openChatFromCta', '#announceChat'].forEach((sel) => {
    $(sel).addEventListener('click', () => openChat());
  });
}

/* ---------- Lead form ---------- */
/* ---------- 需求登记云端提交配置 ----------
 * LEAD_WEBHOOK: 企业微信智能表格「接收外部数据」Webhook 地址。
 * LEAD_FIELD_MAP: 表单字段 -> 智能表格字段ID 的映射。
 * 在智能表格右上角「接收外部数据」开启后可获得这两项，填入即可生效。
 */
const LEAD_WEBHOOK = '';
const LEAD_FIELD_MAP = {
  name: 'f49b07',
  phone: 'f6aefd',
  region: 'f3828c',
  model: 'ff3306',
  need: 'fc83f0',
  time: 'f9348a',
  status: 'ffbd46'
};

async function submitLead(data, time) {
  // 本地留存：既作兜底，也在 Webhook 未配置时保证表单可用
  try {
    const saved = JSON.parse(localStorage.getItem('wuzheng_leads') || '[]');
    saved.push(Object.assign({}, data, { time }));
    localStorage.setItem('wuzheng_leads', JSON.stringify(saved));
  } catch (_) {}
  if (!LEAD_WEBHOOK) return; // 云端通道未启用时仅本地留存，不报错
  const values = {};
  Object.keys(LEAD_FIELD_MAP).forEach((k) => {
    if (k === 'status') { values[LEAD_FIELD_MAP[k]] = [{ text: '待查看' }]; return; }
    const v = k === 'time' ? time : (data[k] || '');
    values[LEAD_FIELD_MAP[k]] = v;
  });
  const payload = { add_records: [{ values }] };
  const res = await fetch(LEAD_WEBHOOK, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('submit failed: ' + res.status);
  const result = await res.json().catch(() => ({}));
  if (result && result.errcode && result.errcode !== 0) throw new Error('submit rejected');
}

function openLead() {
  closeModal($('#productModal'));
  $('#leadModal').classList.add('open');
  $('#leadModal').setAttribute('aria-hidden', 'false');
  $('#leadTip').hidden = true;
  if ($('#leadErr')) $('#leadErr').hidden = true;
  document.body.style.overflow = 'hidden';
}

function initLead() {
  ['#openLeadFromHeader', '#openLeadFromCta'].forEach((sel) => $(sel).addEventListener('click', openLead));
  $('#leadModalClose').addEventListener('click', () => closeModal($('#leadModal')));
  $('#leadModal').addEventListener('click', (e) => { if (e.target === $('#leadModal')) closeModal($('#leadModal')); });
  $('#leadForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type=submit]');
    const data = Object.fromEntries(new FormData(e.target).entries());
    const time = new Date().toLocaleString('zh-CN', { hour12: false });
    $('#leadTip').hidden = true;
    if ($('#leadErr')) $('#leadErr').hidden = true;
    if (btn) { btn.disabled = true; btn.textContent = '提交中…'; }
    try {
      await submitLead(data, time);
      e.target.reset();
      $('#leadTip').hidden = false;
    } catch (err) {
      if ($('#leadErr')) $('#leadErr').hidden = false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = '提交需求'; }
    }
  });
}

/* ---------- Init ---------- */
document.addEventListener('DOMContentLoaded', () => {
  buildFilters();
  renderProducts();
  initChat();
  initLead();

  $('#productFilters').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter');
    if (!btn) return;
    $$('.filter').forEach((b) => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    renderProducts(btn.dataset.filter);
  });

  $('#productGrid').addEventListener('click', (e) => {
    const detail = e.target.closest('[data-detail]');
    if (detail) openProductModal(detail.dataset.detail);
  });

  document.addEventListener('click', (e) => {
    const ask = e.target.closest('[data-ask]');
    if (ask) {
      if ($('#productModal').classList.contains('open')) closeModal($('#productModal'));
      openChat(ask.dataset.ask);
      return;
    }
    if (e.target.closest('[data-open-lead]')) openLead();
  });

  $('#productModalClose').addEventListener('click', () => closeModal($('#productModal')));
  $('#productModal').addEventListener('click', (e) => { if (e.target === $('#productModal')) closeModal($('#productModal')); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal($('#productModal'));
      closeModal($('#leadModal'));
      closeChat();
    }
  });

  $('#navToggle').addEventListener('click', () => {
    const nav = $('#siteNav');
    nav.classList.toggle('open');
    $('#navToggle').setAttribute('aria-expanded', nav.classList.contains('open') ? 'true' : 'false');
  });
  $$('#siteNav a').forEach((a) => a.addEventListener('click', () => {
    $('#siteNav').classList.remove('open');
    $('#navToggle').setAttribute('aria-expanded', 'false');
  }));

  if (window.location.hash === '#chat') openChat();
});
