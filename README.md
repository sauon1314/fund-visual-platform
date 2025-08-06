# 基金可视化平台 (Fund Visualization Platform)

一个基于 React + Vite + Ant Design + ECharts 的现代化基金管理和可视化平台。

## 🚀 功能特性

### 📊 基金页面
- **基金汇总统计**：总投入金额、当前总市值、累计盈利、基金数量
- **基金列表**：展示基金名称、已投入金额、持仓占比、累计盈利、今日预测涨跌幅
- **持仓详情**：点击查看持仓，展示基金包含的所有股票及今日曲线

### 📈 股票页面
- **股票汇总**：展示所有持有基金涉及的股票
- **股票信息**：股票名称、所属基金、今日预测涨跌幅、今日曲线
- **实时数据**：基于 mock 数据的股票走势展示

### 🔥 热点板块页面
- **板块热点**：展示今日市场热点板块
- **智能过滤**：排除已持有基金/股票涉及的板块
- **投资机会**：发现未持有的热门投资机会

## 🛠️ 技术栈

- **前端框架**：React 18 + Vite
- **UI 组件库**：Ant Design
- **图表库**：ECharts + echarts-for-react
- **路由管理**：React Router DOM
- **样式**：CSS3 + Ant Design 主题

## 📦 安装和运行

### 环境要求
- Node.js >= 16.0.0
- npm >= 8.0.0

### 安装依赖
```bash
npm install
```

### 开发模式
```bash
npm run dev
```
访问 http://localhost:5173

### 构建生产版本
```bash
npm run build
```

### 预览生产版本
```bash
npm run preview
```

## 📁 项目结构

```
fund-visual-platform/
├── public/                 # 静态资源
├── src/
│   ├── components/         # 公共组件
│   │   └── FundHoldingsModal.jsx
│   ├── pages/             # 页面组件
│   │   ├── FundPage.jsx
│   │   ├── StockPage.jsx
│   │   └── HotSectorPage.jsx
│   ├── mock/              # 模拟数据
│   │   └── data.js
│   ├── App.jsx            # 主应用组件
│   ├── App.css            # 应用样式
│   └── main.jsx           # 应用入口
├── package.json
├── vite.config.js
└── README.md
```

## 🎯 核心功能

### 基金汇总统计
- 实时计算总投入金额、总市值、累计盈利
- 可视化展示基金投资组合概况

### 智能持仓分析
- 基金持仓比例自动计算
- 股票走势图表展示
- 今日预测涨跌幅显示

### 热点板块发现
- 市场热点板块实时展示
- 智能过滤已持有资产
- 投资机会推荐

## 🔧 开发说明

### 添加新页面
1. 在 `src/pages/` 目录下创建新页面组件
2. 在 `src/App.jsx` 中添加路由配置
3. 在顶部导航中添加对应菜单项

### 修改数据源
1. 编辑 `src/mock/data.js` 文件
2. 更新对应的数据结构
3. 页面会自动使用新的数据

### 自定义样式
1. 修改 `src/App.css` 中的全局样式
2. 在对应组件中添加局部样式
3. 使用 Ant Design 的主题定制功能

## 🚀 部署说明

### 构建生产版本
```bash
npm run build
```

### 部署到服务器
1. 将 `dist` 目录上传到服务器
2. 配置 Nginx 指向 `dist` 目录
3. 确保服务器防火墙放通 80 端口

### Nginx 配置示例
```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    root /path/to/your/dist;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

## 📝 更新日志

### v1.0.0 (2024-08-06)
- ✨ 初始版本发布
- 🎨 基金汇总统计功能
- 📊 基金列表和持仓详情
- 📈 股票页面和走势图表
- 🔥 热点板块页面
- 🎨 响应式设计和美化样式

## 🤝 贡献指南

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 📞 联系方式

- 项目维护者：孙奥
- 邮箱：[your-email@example.com]
- 项目地址：[GitHub Repository URL]

---

⭐ 如果这个项目对你有帮助，请给个 Star 支持一下！
