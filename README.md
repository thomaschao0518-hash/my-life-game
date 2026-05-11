# My Life v4.3 - AI人生模拟游戏

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-14.0-black?style=for-the-badge&logo=next.js" alt="Next.js">
  <img src="https://img.shields.io/badge/TypeScript-5.7-blue?style=for-the-badge&logo=typescript" alt="TypeScript">
  <img src="https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?style=for-the-badge&logo=supabase" alt="Supabase">
  <img src="https://img.shields.io/badge/Claude_AI-3.5_sonnet-orange?style=for-the-badge&logo=anthropic" alt="Claude AI">
  <img src="https://img.shields.io/badge/Stripe-支付系统-6772E5?style=for-the-badge&logo=stripe" alt="Stripe">
</p>

## 🎮 项目概述

**My Life v4.3** 是一款基于AI的人生模拟游戏，结合了深度学习的叙事系统、现实主义的人生模拟和完整的商业化订阅管理。用户通过创建DNA档案，在AI的引导下体验完整的人生旅程，最终获得详尽的终局审计报告。

## ✨ 核心功能

### 🧬 DNA档案创建
- **7步创建流程**: 从基础信息到人生目标的完整配置
- **RIASEC兴趣模型**: 基于霍兰德职业兴趣理论的6维评估
- **认知风格系统**: 逻辑/直觉 × 稳健/冒险的4种组合
- **学术能力评估**: 数学、理化、语文、外语、历史政治五维评估
- **家庭背景分析**: 财富、社会关系、教育重视度三维评估

### 🤖 AI叙事系统
- **Claude 3.5 Sonnet驱动**: 高质量的叙事和决策生成
- **SYNC_BLOCK机制**: 结构化游戏状态实时同步
- **现实主义优先**: 不保证成功，允许失败的真实人生体验
- **因果延迟效应**: 决策影响在多年后显现
- **概率计算引擎**: 隐藏的成功概率和随机事件

### 📊 游戏界面
- **六维属性系统**: 精力、财富、健康、技能、声望、幸福的可视化展示
- **决策选项**: A/B/C/D四个选择的多维度人生决策
- **物品栏系统**: 技能、证书、资产、关系和经历的收集
- **时间线组件**: 人生重要事件和成就的历史记录
- **世界快讯**: 时代背景、地点变化和历史新闻

### 📄 报告导出
- **Word报告生成**: 专业的终局审计报告导出
- **完整分析**: 执行摘要、决策分析、属性发展、建议反思
- **数据可视化**: 表格、图表、评分系统集成
- **一键分享**: 易于分享的游戏成果展示

### 🔐 用户认证与订阅
- **Supabase认证**: 安全的用户注册、登录和管理
- **Stripe集成**: 完整的订阅和支付系统
- **三层订阅计划**: 免费版、基础版、专业版
- **账户管理**: 个人资料、安全设置、偏好配置
- **客户门户**: 自主管理订阅和支付方式

## 🏗️ 技术架构

### 前端
- **Next.js 14**: App Router和服务器组件
- **TypeScript**: 类型安全和代码质量
- **Tailwind CSS**: 原子化CSS和响应式设计
- **React组件**: 模块化和可复用的UI组件

### 后端
- **Supabase**: PostgreSQL数据库和用户认证
- **Claude API**: AI对话和内容生成
- **Stripe API**: 订阅管理和支付处理
- **自定义API**: Next.js API路由和服务器端逻辑

### 数据同步
- **SYNC_BLOCK系统**: JSON结构化的游戏状态同步
- **实时更新**: 数据库事务和状态一致性
- **错误处理**: 完善的验证和恢复机制
- **Webhook**: Stripe事件处理和订阅状态同步

## 🚀 快速开始

### 1. 环境准备
```bash
# 克隆项目
git clone https://github.com/your-username/my-life-v4.git
cd my-life-v4

# 或者如果项目已在本地，直接进入
cd d:/00_MyWorld/Mylife4

# 安装依赖
npm install

# 配置环境变量
cp .env.example .env.local
# 编辑 .env.local 文件，填入必要的API密钥
```

### 2. 服务配置（必须）
```bash
# 配置 Supabase (数据库和用户认证)
# 1. 访问 https://supabase.com 注册并创建项目
# 2. 复制项目URL和API密钥到 .env.local

# 配置 Claude AI
# 1. 访问 https://console.anthropic.com 注册并获取API密钥
# 2. 复制密钥到 ANTHROPIC_API_KEY

# 配置 Stripe (可选，用于订阅功能)
# 1. 访问 https://stripe.com 注册商家账户
# 2. 获取API密钥配置到 .env.local
```

### 3. 数据库初始化
```bash
# 导入数据库Schema (在Supabase SQL Editor中执行 supabase_schema.sql)
npm run supabase:init

# 生成TypeScript类型定义
npm run supabase:gen-types
```

### 4. 启动开发服务器
```bash
npm run dev
# 访问 http://localhost:3000
# 测试账号: test@example.com / password123
```

## 📋 配置要求

### 必需服务
1. **Supabase账户**: 数据库和用户认证
2. **Anthropic账户**: Claude API密钥 (claude-3.5-sonnet)
3. **Stripe账户**: 订阅和支付处理

### 环境变量
```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here

# Anthropic Claude API
ANTHROPIC_API_KEY=your-claude-api-key-here

# Stripe
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
```

## 🛠️ 开发指南

### 项目结构
```
Mylife4/
├── app/                    # Next.js 14 App Router
│   ├── account/           # 账户管理页面
│   ├── api/               # API路由
│   ├── auth/              # 认证页面
│   ├── create/            # DNA档案创建
│   ├── dashboard/         # 用户仪表板
│   ├── game/              # 游戏页面
│   └── layout.tsx         # 根布局
├── components/            # React组件
│   ├── game/              # 游戏组件
│   ├── auth-provider.tsx  # 认证上下文
│   └── navigation.tsx     # 导航组件
├── lib/                   # 工具函数
│   ├── auth.ts           # 认证函数
│   ├── claude-client.ts  # Claude客户端
│   ├── game-engine.ts    # 游戏引擎
│   ├── stripe-client.ts  # Stripe客户端
│   └── word-exporter.ts  # Word导出器
├── types.ts               # TypeScript类型定义
├── supabase-client.ts     # Supabase客户端
└── package.json           # 项目依赖
```

### 关键文件说明
- `lib/stripe-client.ts`: Stripe订阅管理集成
- `lib/sync-block-parser.ts`: SYNC_BLOCK数据解析器
- `app/api/subscription/`: 订阅管理API路由
- `components/game/word-report-exporter.tsx`: Word报告导出组件

## 📈 商业模型

### 订阅计划
| 功能 | 免费版 | 基础版 | 专业版 |
|------|--------|--------|--------|
| 价格 | 免费 | $9.99/月 | $19.99/月 |
| 游戏数量 | 1个 | 3个 | 无限 |
| AI叙事 | 基础 | 完整 | 高级 |
| 报告导出 | 无 | Word基础版 | Word+PDF完整版 |
| 决策分析 | 基础 | 详细 | 深度分析 |
| 客服支持 | 社区 | 优先 | 专属 |

### 收入模型
- **免费增值模式**: 基础功能免费，高级功能订阅
- **自动续费**: 稳定的经常性收入
- **多层定价**: 满足不同用户需求
- **企业合作**: 教育机构和职业规划服务

## 🔧 维护和部署

### 生产部署
```bash
# 构建项目
npm run build

# 启动生产服务器
npm start

# 或者使用PM2
pm2 start npm --name "mylife" -- start
```

### 监控和维护
1. **错误监控**: 配置Sentry或类似服务
2. **性能监控**: 使用Next.js Analytics
3. **安全更新**: 定期更新依赖包
4. **数据备份**: 数据库定期备份计划

## 📚 文档资源

### 项目文档
- [数据库配置指南](./README-database.md)
- [项目总结文档](./PROJECT_SUMMARY.md)
- [开发概述文档](./overview.md)

### 外部资源
- [Supabase文档](https://supabase.com/docs)
- [Claude API文档](https://docs.anthropic.com/claude/reference)
- [Stripe文档](https://stripe.com/docs)
- [Next.js文档](https://nextjs.org/docs)

## 👥 贡献指南

1. Fork项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 📞 联系方式

- **项目主页**: [My Life v4.3](https://mylife.com)
- **支持邮箱**: support@mylife.com
- **问题反馈**: [GitHub Issues](https://github.com/your-repo/issues)

## ✨ 致谢

- **Anthropic**: 提供强大的Claude AI API
- **Supabase**: 优秀的开源BaaS平台
- **Stripe**: 可靠的支付处理服务
- **Next.js**: 现代化的React框架

---

<p align="center">
  <b>✨ 开始你的人生模拟之旅！ ✨</b>
</p>