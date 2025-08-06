// 基金 mock 数据
export const funds = [
  {
    id: 'f1',
    name: '易方达蓝筹',
    amount: 1000,
    input: 9000, // 投入金额
    price: 11.5, // 当前单价
    profit: 1200,
    todayChange: 1.2,
    holdings: [
      { name: '贵州茅台', ratio: 10, todayCurve: [1800,1810,1820,1815,1830,1840,1835] },
      { name: '宁德时代', ratio: 8, todayCurve: [300,305,310,308,312,315,318] },
    ],
  },
  {
    id: 'f2',
    name: '南方成长',
    amount: 800,
    input: 7000, // 投入金额
    price: 10.5, // 当前单价
    profit: 800,
    todayChange: -0.5,
    holdings: [
      { name: '宁德时代', ratio: 12, todayCurve: [300,305,310,308,312,315,318] },
      { name: '比亚迪', ratio: 7, todayCurve: [200,202,205,207,210,212,215] },
    ],
  },
];

// 股票 mock 数据
export const stocks = [
  {
    id: 's1',
    name: '贵州茅台',
    funds: ['易方达蓝筹'],
    todayChange: 2.1,
    todayCurve: [1800,1810,1820,1815,1830,1840,1835],
  },
  {
    id: 's2',
    name: '宁德时代',
    funds: ['易方达蓝筹', '南方成长'],
    todayChange: -0.8,
    todayCurve: [300,305,310,308,312,315,318],
  },
  {
    id: 's3',
    name: '比亚迪',
    funds: ['南方成长'],
    todayChange: 1.5,
    todayCurve: [200,202,205,207,210,212,215],
  },
];

// 热点板块 mock 数据
export const hotSectors = [
  {
    id: 'h1',
    name: '新能源',
    todayChange: 3.2,
    stocks: ['宁德时代', '比亚迪'],
  },
  {
    id: 'h2',
    name: '半导体',
    todayChange: 2.5,
    stocks: ['中芯国际', '兆易创新'],
  },
];