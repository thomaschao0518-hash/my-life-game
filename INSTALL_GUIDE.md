# My Life v4.3 安装与部署指南

## 📋 目录
1. [快速安装](#快速安装)
2. [详细配置](#详细配置)
3. [数据库设置](#数据库设置)
4. [服务配置](#服务配置)
5. [GitHub上传](#github上传)
6. [生产部署](#生产部署)
7. [故障排除](#故障排除)

## 🚀 快速安装

### 系统要求
- **Node.js**: 18.0 或更高版本
- **npm**: 9.0 或更高版本
- **Git**: 2.30 或更高版本
- **内存**: 至少 4GB RAM
- **磁盘空间**: 至少 2GB 可用空间

### 1. 克隆项目
```bash
# 克隆项目到本地
git clone <repository-url>
cd Mylife4

# 或者如果项目已经在本地，进入项目目录
cd d:/00_MyWorld/Mylife4
```

### 2. 安装依赖
```bash
# 使用 npm 安装所有依赖
npm install

# 或者使用 yarn
yarn install
```

### 3. 环境配置
```bash
# 复制环境变量示例文件
cp .env.example .env.local

# 编辑环境变量文件
# Windows 使用记事本：
notepad .env.local
# 或者使用 VS Code：
code .env.local
```

### 4. 启动开发服务器
```bash
# 启动开发服务器
npm run dev

# 访问 http://localhost:3000
```

## 🔧 详细配置

### 必需的环境变量
在 `.env.local` 文件中配置以下变量：

```bash
# === Supabase 配置 ===
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here

# === Anthropic Claude API 配置 ===
ANTHROPIC_API_KEY=your-claude-api-key-here

# === Stripe 支付配置 ===
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

# === 应用配置 ===
NEXT_PUBLIC_BASE_URL=http://localhost:3000
NODE_ENV=development
```

### 可选配置
```bash
# 邮件配置 (用于通知功能)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# 分析和监控
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
SENTRY_DSN=https://your-sentry-dsn.ingest.sentry.io/xxxxxxx
```

## 🗄️ 数据库设置

### 1. Supabase 数据库设置
1. **访问 [Supabase](https://supabase.com)** 并注册账户
2. **创建新项目**
   - 项目名称: `my-life-v4`
   - 数据库密码: 设置安全密码
   - 区域: 选择离用户最近的地理位置
3. **获取连接信息**
   - 在项目设置中找到 `Project URL`
   - 在 API 设置中找到 `anon public` 密钥

### 2. 导入数据库 Schema
```bash
# 方法 1: 使用 Supabase Dashboard
# 1. 登录 Supabase Dashboard
# 2. 进入 SQL Editor
# 3. 复制 supabase_schema.sql 内容并执行

# 方法 2: 使用命令行
npm run supabase:init

# 生成 TypeScript 类型定义
npm run supabase:gen-types
```

### 3. 数据库脚本说明
- `supabase_schema.sql`: 数据库表结构和函数定义
- `init-database.sh`: 自动化初始化脚本
- `database.types.ts`: 自动生成的 TypeScript 类型

## 🔗 服务配置

### 1. Anthropic Claude API
1. **注册 Anthropic 账户**
   - 访问 [Anthropic Console](https://console.anthropic.com)
   - 注册并验证邮箱
2. **获取 API 密钥**
   - 在账户设置中创建新的 API 密钥
   - 选择 `claude-3.5-sonnet` 模型权限
   - 复制 API 密钥到 `ANTHROPIC_API_KEY`

### 2. Stripe 支付配置
1. **注册 Stripe 账户**
   - 访问 [Stripe 官网](https://stripe.com)
   - 创建商家账户并完成验证
2. **获取 API 密钥**
   - 在开发者设置中找到 API 密钥
   - 需要:
     - **Secret Key** (`sk_...`)
     - **Publishable Key** (`pk_...`)
     - **Webhook Secret** (`whsec_...`)
3. **配置 Webhook**
   - Webhook URL: `https://your-domain.com/api/subscription/webhook`
   - 监听事件: `checkout.session.completed`, `customer.subscription.updated`, `invoice.payment_succeeded`

### 3. 配置检查
```bash
# 检查所有服务连接
npm run type-check  # TypeScript 类型检查

# 启动服务器测试
npm run dev

# 访问以下页面测试:
# - http://localhost:3000/auth/login (登录页面)
# - http://localhost:3000/create (DNA档案创建)
```

## 📤 GitHub上传

### 1. 初始化 Git 仓库
```bash
# 进入项目目录
cd d:/00_MyWorld/Mylife4

# 初始化 Git
git init

# 添加所有文件到暂存区
git add .

# 提交初始版本
git commit -m "初始提交: My Life v4.3 AI人生模拟游戏"

# 查看提交历史
git log --oneline
```

### 2. 创建 GitHub 仓库
1. **登录 GitHub**
   - 访问 [GitHub.com](https://github.com)
   - 点击右上角 "+" → "New repository"
2. **配置仓库**
   - Repository name: `my-life-v4`
   - Description: "AI人生模拟游戏，基于Claude AI的现实主义人生叙事系统"
   - Visibility: Public (推荐) 或 Private
   - 不初始化 README (项目已有README)
3. **获取仓库URL**
   - 复制 `https://github.com/your-username/my-life-v4.git`

### 3. 推送到 GitHub
```bash
# 添加远程仓库
git remote add origin https://github.com/your-username/my-life-v4.git

# 重命名默认分支为 main
git branch -M main

# 推送代码到 GitHub
git push -u origin main

# 验证推送成功
git remote -v
git branch -r
```

### 4. 分支管理
```bash
# 创建新功能分支
git checkout -b feature/add-dark-mode

# 提交更改
git add .
git commit -m "添加暗色模式支持"

# 推送到远程分支
git push -u origin feature/add-dark-mode

# 创建 Pull Request
# 1. 访问 GitHub 仓库
# 2. 点击 "Compare & pull request"
# 3. 填写描述并创建 PR

# 合并到主分支
git checkout main
git merge feature/add-dark-mode
git push origin main
```

### 5. GitHub Actions 自动化
创建 `.github/workflows/ci-cd.yml`:
```yaml
name: CI/CD Pipeline

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        
    - name: Install dependencies
      run: npm ci
      
    - name: Type check
      run: npm run type-check
      
    - name: Lint
      run: npm run lint
```

## 🚢 生产部署

### 1. Vercel 部署 (推荐)
1. **访问 [Vercel](https://vercel.com)** 并注册
2. **导入 GitHub 仓库**
   - 点击 "Import Project"
   - 选择 `my-life-v4` 仓库
3. **配置环境变量**
   - 在项目设置中添加所有 `.env.local` 中的变量
4. **部署**
   - 点击 "Deploy"
   - 部署完成后获取生产URL

### 2. 自定义服务器部署
```bash
# 构建生产版本
npm run build

# 启动生产服务器
npm start

# 使用 PM2 管理进程
npm install -g pm2
pm2 start npm --name "mylife" -- start
pm2 save
pm2 startup
```

### 3. 域名配置
1. **购买域名**
   - 推荐: Namecheap, GoDaddy, Cloudflare
2. **配置DNS**
   - A记录: `@` → Vercel IP
   - CNAME: `www` → `your-vercel-app.vercel.app`
3. **SSL证书**
   - Vercel 自动提供免费 SSL
   - 或使用 Let's Encrypt

## 🔍 故障排除

### 常见问题

#### 1. 安装失败
```bash
# 清除 npm 缓存
npm cache clean --force

# 删除 node_modules
rm -rf node_modules

# 重新安装
npm install
```

#### 2. 环境变量未生效
```bash
# 确保文件名称正确
.env.local  # 开发环境
.env.production  # 生产环境

# 重启服务器
npm run dev
```

#### 3. 数据库连接错误
```bash
# 检查 Supabase 连接
curl https://your-project.supabase.co/rest/v1/

# 验证 API 密钥
echo $NEXT_PUBLIC_SUPABASE_ANON_KEY

# 检查数据库权限
# 确保启用了 RLS (Row Level Security)
```

#### 4. Stripe Webhook 失败
```bash
# 检查 Webhook 签名
# 在 Stripe Dashboard 中查看 Webhook 事件日志

# 本地测试 Webhook
stripe listen --forward-to localhost:3000/api/subscription/webhook
```

#### 5. AI 功能不可用
```bash
# 检查 Claude API 密钥
echo $ANTHROPIC_API_KEY

# 测试 API 连接
curl https://api.anthropic.com/v1/messages \
  -H "x-api-key: $ANTHROPIC_API_KEY" \
  -H "anthropic-version: 2023-06-01" \
  -H "content-type: application/json" \
  -d '{"model":"claude-3-5-sonnet-20241022","max_tokens":100,"messages":[{"role":"user","content":"Hello"}]}'
```

### 监控和维护
1. **日志查看**
```bash
# 查看应用日志
pm2 logs mylife

# 查看错误日志
cat logs/error.log

# 监控性能
pm2 monit
```

2. **定期备份**
```bash
# 数据库备份
pg_dump mylife_db > backup_$(date +%Y%m%d).sql

# 上传到云存储
aws s3 cp backup_*.sql s3://your-bucket/backups/
```

## 📞 支持与帮助

### 官方支持渠道
- **GitHub Issues**: [问题报告](https://github.com/your-username/my-life-v4/issues)
- **支持邮箱**: support@mylife.com
- **社区论坛**: [Discord 服务器](https://discord.gg/your-invite-link)

### 文档资源
- [项目 README](./README.md)
- [数据库指南](./README-database.md)
- [API 文档](./docs/api.md)

### 更新与升级
```bash
# 检查更新
npm outdated

# 更新依赖
npm update

# 更新到最新版本
npm install package-name@latest

# 定期运行
npm audit fix
```

## 🎯 总结

遵循本指南，您可以：
1. ✅ **成功安装** My Life v4.3 到本地环境
2. ✅ **完整配置** 所有必需的服务和API
3. ✅ **安全部署** 到生产环境
4. ✅ **高效管理** 代码版本和协作开发

项目现已准备好供用户使用！开始你的AI人生模拟之旅吧！

---

*最后更新: 2026年3月19日*
*版本: My Life v4.3.0*
*文档状态: 完整*