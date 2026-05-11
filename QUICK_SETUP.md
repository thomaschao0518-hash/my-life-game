# My Life v4.3 快速设置指南

## 📌 一句话指南
**安装**: 运行 `npm install` + 配置 `.env.local` → `npm run dev`  
**GitHub上传**: `git init` → `git add .` → `git commit` → `git remote add` → `git push`

## ⚡ 极速安装（5分钟）

### Windows 用户
```cmd
cd d:\00_MyWorld\Mylife4
scripts\install-windows.bat
```

### Linux/macOS 用户
```bash
cd d:/00_MyWorld/Mylife4
chmod +x scripts/quick-install.sh
./scripts/quick-install.sh install
```

### 手动安装
```bash
# 1. 安装依赖
npm install

# 2. 复制环境变量文件
cp .env.example .env.local

# 3. 编辑 .env.local，配置以下必须项：
#    - NEXT_PUBLIC_SUPABASE_URL (来自 https://supabase.com)
#    - NEXT_PUBLIC_SUPABASE_ANON_KEY (来自 Supabase)
#    - ANTHROPIC_API_KEY (来自 https://console.anthropic.com)

# 4. 启动服务器
npm run dev
```

## 🚀 快速部署到生产

### Vercel（最简单）
1. 访问 https://vercel.com 并注册
2. 导入 GitHub 仓库
3. 在项目设置中添加所有环境变量
4. 点击 "Deploy"

### 自定义服务器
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

## 📤 GitHub 快速上传（3分钟）

### 第一次上传
```bash
# 步骤1: 初始化Git
git init
git add .
git commit -m "My Life v4.3 初始提交"

# 步骤2: 创建GitHub仓库（访问 https://github.com → New repository）
# 仓库名: my-life-v4
# 描述: AI人生模拟游戏
# 不要初始化 README

# 步骤3: 获取仓库URL
# 例如: https://github.com/你的用户名/my-life-v4.git

# 步骤4: 推送到GitHub
git remote add origin https://github.com/你的用户名/my-life-v4.git
git branch -M main
git push -u origin main
```

### 日常开发
```bash
# 创建新功能分支
git checkout -b feature/你的功能名称

# 开发完成后提交
git add .
git commit -m "添加新功能"

# 推送到GitHub
git push -u origin feature/你的功能名称

# 创建 Pull Request 并合并
```

## 🔧 必需配置清单

### 1. Supabase 配置（必须）
1. 访问 https://supabase.com 注册
2. 创建新项目
3. 在项目设置中获取：
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** 密钥 → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. 在 SQL Editor 中执行 `supabase_schema.sql`

### 2. Claude API 配置（必须）
1. 访问 https://console.anthropic.com 注册
2. 创建 API 密钥
3. 复制密钥到 `ANTHROPIC_API_KEY`

### 3. Stripe 配置（可选，用于订阅功能）
1. 访问 https://stripe.com 注册商家账户
2. 在开发者设置中获取：
   - **Secret Key** → `STRIPE_SECRET_KEY`
   - **Publishable Key** → `STRIPE_PUBLISHABLE_KEY`
   - **Webhook Secret** → `STRIPE_WEBHOOK_SECRET`

## 🎯 测试验证

### 快速测试
1. 访问 http://localhost:3000/auth/register 注册账号
2. 使用测试账号登录：test@example.com / password123
3. 访问 http://localhost:3000/create 创建DNA档案
4. 开始游戏体验

### 功能检查清单
- [ ] 用户注册/登录功能正常
- [ ] DNA档案创建流程完整
- [ ] 游戏界面显示正常
- [ ] AI对话功能可用
- [ ] 属性面板更新正常
- [ ] 报告导出功能正常

## 🆘 故障排除

### 常见问题
1. **环境变量不生效**
   - 确保文件名为 `.env.local`
   - 重启服务器：`npm run dev`

2. **数据库连接错误**
   - 检查 Supabase 项目是否正常运行
   - 验证 API 密钥是否正确

3. **AI 功能不可用**
   - 检查 Claude API 密钥是否有效
   - 确保有足够的 API 额度

4. **GitHub 推送失败**
   - 检查网络连接
   - 验证 GitHub 账户权限
   - 使用 SSH 密钥替代 HTTPS

## 📚 完整文档

| 文档 | 用途 | 链接 |
|------|------|------|
| INSTALL_GUIDE.md | 完整安装部署指南 | [查看](../INSTALL_GUIDE.md) |
| GITHUB_GUIDE.md | GitHub上传完整指南 | [查看](../GITHUB_GUIDE.md) |
| README.md | 项目概述和功能介绍 | [查看](../README.md) |
| overview.md | 开发概述和技术架构 | [查看](../overview.md) |

## 📞 支持与帮助

### 获取帮助
- **GitHub Issues**: [报告问题](https://github.com/你的用户名/my-life-v4/issues)
- **快速修复**: 检查 `troubleshooting` 部分
- **社区支持**: 项目 Discord 服务器

### 版本信息
- **项目版本**: v4.3.0
- **Node.js**: 要求 ≥ 18.0.0
- **Next.js**: 14.2.35
- **文档版本**: 2026-03-19

## 🎉 完成庆祝

```bash
# 安装完成后的庆祝命令
echo "✨ My Life v4.3 安装成功！ ✨"
echo "🚀 启动服务器: npm run dev"
echo "🌐 访问: http://localhost:3000"
echo "📚 完整文档在项目根目录"
```

---

**✨ 现在开始你的 AI 人生模拟之旅！**