# 🌙 解梦大师

> 古今解梦双轨解读桌面软件 —— 西方心理学与中国传统智慧的完美融合

![Version](https://img.shields.io/badge/version-1.2.0-blue)
![Platform](https://img.shields.io/badge/platform-Windows-blue)
![License](https://img.shields.io/badge/license-MIT-green)

---

## ✨ 功能特色

### 🌌 三种解梦模式

| 模式 | 代表人物 | 特点 |
|------|----------|------|
| 🧠 **弗洛伊德派** | 弗洛伊德 | 潜意识分析、童年创伤、压抑欲望 |
| 🏛️ **荣格派** | 荣格 | 集体无意识、原型象征、自性化 |
| 🔮 **玄学派** | 周公 | 周公解梦、吉凶判断、风水方位 |

### 📔 核心功能

- **智能解读** - 支持长梦境智能分段，深入分析每个段落
- **梦境日记** - 记录与管理您的梦境历程
- **梦境词典** - 78+ 常见梦境符号解析
- **AI 对话** - 与 AI 深入探讨梦境含义
- **情绪追踪** - 记录梦境情绪，洞察内心变化
- **词云分析** - 可视化梦境关键词
- **趋势分析** - 统计梦境模式与规律
- **明星梦境** - 名人梦境故事参考
- **批量导出** - 一键导出梦境日记为 PDF

### 🎨 AI 能力

- 支持多种 AI 模型（DeepSeek、豆包等）
- 智能生成梦境配图
- 荣格原型自动检测

---

## 📸 界面预览

![解梦大师界面](docs/screenshot.png)

---

## 🚀 快速开始

### 安装使用

1. 下载最新版本的安装包
2. 运行 `解梦大师.exe` 安装程序
3. 安装完成后启动应用

### 源码运行

```bash
# 克隆仓库
git clone https://github.com/guyue581/dream-master.git
cd dream-master

# 安装依赖
npm install

# 开发模式运行
npm run electron:dev

# 构建 Windows 安装包
npm run electron:build
```

---

## ⚙️ 配置说明

首次使用需要配置 AI API：

1. 进入「设置」页面
2. 选择 AI 提供商（支持 DeepSeek、豆包等）
3. 输入 API Key 或 AK/SK
4. 点击「测试连接」验证配置

---

## 🛠️ 技术栈

| 分类 | 技术 |
|------|------|
| 前端框架 | Vue 3 + Composition API |
| 桌面框架 | Electron |
| 状态管理 | Pinia |
| 路由 | Vue Router |
| 构建工具 | Vite |
| UI 样式 | Tailwind CSS |
| 图表 | Chart.js |
| PDF 导出 | jsPDF + html2canvas |

---

## 📁 项目结构

```
源码/
├── electron/          # Electron 主进程
├── public/            # 静态资源
├── src/
│   ├── assets/        # 样式文件
│   ├── components/    # 公共组件
│   ├── data/          # 静态数据
│   ├── stores/        # Pinia 状态管理
│   ├── utils/         # 工具函数
│   ├── views/         # 页面组件
│   ├── App.vue        # 根组件
│   ├── main.js        # 入口文件
│   └── router.js      # 路由配置
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

---

## 🌟 未来规划

- [ ] 支持 macOS/Linux 版本
- [ ] 云端梦境同步
- [ ] 梦境社区分享
- [ ] 更多 AI 模型支持
- [ ] 梦境符号数据库扩充

---

## 📄 开源协议

本项目采用 [MIT License](LICENSE) 开源，欢迎 Star 和 Fork！

---

## 🙏 致谢

- [Vue.js](https://vuejs.org/) - 渐进式 JavaScript 框架
- [Electron](https://www.electronjs.org/) - 跨平台桌面应用框架
- [Tailwind CSS](https://tailwindcss.com/) - 功能优先的 CSS 框架

---

**🌙 穿越潜意识的迷雾，揭示命运的启示**
