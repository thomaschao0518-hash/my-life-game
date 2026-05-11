# GitHub 上传完整指南

## 📋 目录
1. [准备工作](#准备工作)
2. [Git基础配置](#git基础配置)
3. [首次上传](#首次上传)
4. [日常开发流程](#日常开发流程)
5. [分支管理策略](#分支管理策略)
6. [GitHub Actions自动化](#github-actions自动化)
7. [常见问题](#常见问题)

## 🛠️ 准备工作

### 1. 安装 Git
```bash
# Windows: 下载并安装 Git for Windows
# https://git-scm.com/download/win

# 验证安装
git --version
# 应显示: git version 2.30.0 或更高
```

### 2. 配置 Git 全局设置
```bash
# 配置用户名
git config --global user.name "你的名字"

# 配置邮箱
git config --global user.email "你的邮箱@example.com"

# 配置默认编辑器
git config --global core.editor "code --wait"  # VS Code

# 配置换行符处理（重要！）
git config --global core.autocrlf true

# 查看配置
git config --list
```

### 3. 生成 SSH 密钥（可选但推荐）
```bash
# 生成 SSH 密钥
ssh-keygen -t ed25519 -C "你的邮箱@example.com"

# 将公钥添加到 GitHub
# 1. 复制公钥内容
cat ~/.ssh/id_ed25519.pub
# 2. 访问 GitHub → Settings → SSH and GPG keys → New SSH key
# 3. 粘贴并保存

# 测试 SSH 连接
ssh -T git@github.com
# 应显示: Hi username! You've successfully authenticated...
```

## 🚀 Git基础配置

### 1. 初始化本地仓库
```bash
# 进入项目目录
cd d:/00_MyWorld/Mylife4

# 初始化 Git 仓库
git init

# 查看状态
git status
```

### 2. 配置 .gitignore
项目已包含完整的 `.gitignore` 文件，保护以下内容：
- 敏感文件（环境变量、密钥）
- 开发环境文件（node_modules、构建产物）
- IDE 配置文件
- 操作系统临时文件

### 3. 首次提交
```bash
# 添加所有文件到暂存区
git add .

# 提交初始版本
git commit -m "初始提交: My Life v4.3 AI人生模拟游戏

- 项目基础架构
- Next.js 14 + TypeScript + Tailwind CSS
- Supabase 数据库集成
- Claude AI 深度集成
- Stripe 订阅管理系统
- Word报告导出功能"

# 查看提交历史
git log --oneline --graph
```

## 📤 首次上传到 GitHub

### 1. 创建 GitHub 仓库
1. **登录 GitHub** (https://github.com)
2. **创建新仓库**
   - 点击右上角 "+" → "New repository"
   - Repository name: `my-life-v4`
   - Description: "AI人生模拟游戏，基于Claude AI的现实主义人生叙事系统"
   - Public/Private: 根据需要选择
   - **不要**初始化 README, .gitignore, license
3. **复制仓库URL**
   - HTTPS: `https://github.com/你的用户名/my-life-v4.git`
   - SSH: `git@github.com:你的用户名/my-life-v4.git`

### 2. 连接远程仓库
```bash
# 添加远程仓库（使用HTTPS或SSH）
git remote add origin https://github.com/你的用户名/my-life-v4.git

# 查看远程仓库
git remote -v
# 应显示:
# origin  https://github.com/你的用户名/my-life-v4.git (fetch)
# origin  https://github.com/你的用户名/my-life-v4.git (push)
```

### 3. 重命名默认分支
```bash
# 重命名分支为 main
git branch -M main

# 验证分支
git branch
# 应显示: * main
```

### 4. 推送到 GitHub
```bash
# 推送代码
git push -u origin main

# 解释:
# -u: 设置上游分支，后续可以直接使用 git push
# origin: 远程仓库名称
# main: 本地分支名称

# 查看推送结果
git branch -r
# 应显示: origin/main
```

### 5. 验证上传
1. 访问你的 GitHub 仓库页面
2. 确认所有文件已上传
3. 检查 README.md 是否正确显示
4. 查看提交历史

## 🔄 日常开发流程

### 1. 拉取最新代码
```bash
# 开始工作前，先拉取最新代码
git pull origin main

# 如果有冲突，解决冲突后提交
git add .
git commit -m "解决合并冲突"
git push
```

### 2. 创建功能分支
```bash
# 创建新分支
git checkout -b feature/add-dark-mode

# 或者从指定分支创建
git checkout -b feature/improve-ai main

# 查看当前分支
git branch
# 应显示: * feature/add-dark-mode
```

### 3. 开发并提交
```bash
# 开发完成后，添加修改
git add .

# 提交更改
git commit -m "添加暗色模式支持

- 新增暗色主题切换组件
- 更新CSS变量和主题配置
- 添加用户偏好设置存储
- 优化移动端显示效果"

# 推送到远程分支
git push -u origin feature/add-dark-mode
```

### 4. 创建 Pull Request
1. 访问 GitHub 仓库页面
2. 点击 "Compare & pull request"
3. 填写 PR 信息：
   - **标题**: 描述功能（如："添加暗色模式支持"）
   - **描述**: 详细说明改动内容和目的
   - **Reviewers**: 指定代码审查者
   - **Assignees**: 指定负责人
   - **Labels**: 添加标签（如：enhancement, bug-fix）
4. 点击 "Create pull request"

### 5. 合并代码
```bash
# 方法1: 在GitHub上合并
# 1. 确保PR通过审查
# 2. 点击 "Merge pull request"
# 3. 点击 "Confirm merge"
# 4. 删除功能分支（可选）

# 方法2: 本地合并
git checkout main
git pull origin main
git merge feature/add-dark-mode
git push origin main

# 删除本地分支
git branch -d feature/add-dark-mode

# 删除远程分支
git push origin --delete feature/add-dark-mode
```

## 🌿 分支管理策略

### 推荐的分支结构
```
main
├── develop
│   ├── feature/add-dark-mode
│   ├── feature/improve-ai
│   └── bugfix/login-issue
└── release/v1.0.0
```

### 1. 主分支（main）
- 始终保持可部署状态
- 所有提交都必须通过 PR 审查
- 只接受来自 develop 分支的合并

### 2. 开发分支（develop）
- 日常开发的主分支
- 从 develop 创建功能分支
- 功能完成后合并回 develop

### 3. 功能分支（feature/*）
- 命名规则: `feature/简短描述`
- 示例: `feature/add-dark-mode`, `feature/improve-ai-narrative`
- 完成后合并到 develop

### 4. 修复分支（bugfix/*）
- 命名规则: `bugfix/简短描述`
- 示例: `bugfix/fix-login-error`, `bugfix/correct-typo`
- 完成后合并到 develop

### 5. 发布分支（release/*）
- 命名规则: `release/版本号`
- 示例: `release/v1.0.0`, `release/v1.1.0`
- 从 develop 分支创建
- 用于版本测试和发布准备

### 6. 热修复分支（hotfix/*）
- 命名规则: `hotfix/简短描述`
- 示例: `hotfix/fix-critical-security-issue`
- 从 main 分支创建
- 紧急修复生产环境问题

## ⚡ GitHub Actions 自动化

### 1. 基础 CI/CD 配置
创建 `.github/workflows/ci-cd.yml`：
```yaml
name: CI/CD Pipeline

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main, develop ]

jobs:
  test:
    runs-on: ubuntu-latest
    
    strategy:
      matrix:
        node-version: [18.x, 20.x]
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: ${{ matrix.node-version }}
        cache: 'npm'
        
    - name: Install dependencies
      run: npm ci
      
    - name: TypeScript type check
      run: npm run type-check
      
    - name: Lint
      run: npm run lint
      
    - name: Build
      run: npm run build
      
    - name: Upload build artifacts
      uses: actions/upload-artifact@v3
      with:
        name: build-artifacts
        path: .next/
```

### 2. 自动部署配置
```yaml
deploy:
  needs: test
  runs-on: ubuntu-latest
  if: github.ref == 'refs/heads/main'
  
  steps:
  - uses: actions/checkout@v3
  
  - name: Setup Node.js
    uses: actions/setup-node@v3
    with:
      node-version: '18'
      
  - name: Install dependencies
    run: npm ci
    
  - name: Build
    run: npm run build
    env:
      NEXT_PUBLIC_SUPABASE_URL: ${{ secrets.SUPABASE_URL }}
      NEXT_PUBLIC_SUPABASE_ANON_KEY: ${{ secrets.SUPABASE_ANON_KEY }}
      ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
      
  - name: Deploy to Vercel
    uses: amondnet/vercel-action@v20
    with:
      vercel-token: ${{ secrets.VERCEL_TOKEN }}
      vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
      vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
      vercel-args: '--prod'
```

### 3. 环境变量管理
在 GitHub Secrets 中添加：
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY` 
- `ANTHROPIC_API_KEY`
- `STRIPE_SECRET_KEY`
- `VERCEL_TOKEN` 等

## ❓ 常见问题

### 1. 上传文件太大怎么办？
```bash
# 移除大文件
git rm --cached large-file.zip

# 添加到 .gitignore
echo "*.zip" >> .gitignore

# 提交更改
git add .gitignore
git commit -m "排除大文件"
```

### 2. 提交了敏感信息怎么办？
```bash
# 从历史中移除敏感文件
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch .env.local" \
  --prune-empty --tag-name-filter cat -- --all

# 强制推送到所有分支
git push origin --force --all

# 告知团队成员重新克隆
```

### 3. 合并冲突如何解决？
```bash
# 查看冲突文件
git status

# 手动编辑冲突文件
# 标记格式：
# <<<<<<< HEAD
# 你的代码
# =======
# 他们的代码
# >>>>>>> branch-name

# 解决后提交
git add resolved-file.ts
git commit -m "解决合并冲突"
```

### 4. 撤销错误的提交
```bash
# 撤销上一次提交，保留更改
git reset --soft HEAD~1

# 撤销上一次提交，丢弃更改
git reset --hard HEAD~1

# 撤销特定提交
git revert <commit-hash>
```

### 5. 分支混乱如何清理？
```bash
# 查看所有分支
git branch -a

# 删除已合并的本地分支
git branch --merged | grep -v "\*" | xargs -n 1 git branch -d

# 删除远程已合并分支
git remote prune origin
```

## 📊 GitHub 最佳实践

### 1. 提交信息规范
```
类型(范围): 简短描述

详细描述（可选）

相关链接（可选）

类型: feat, fix, docs, style, refactor, test, chore
范围: 模块或文件路径
```

示例：
```
feat(auth): 添加Google OAuth登录支持

- 集成Google OAuth2.0
- 新增登录选项组件
- 更新用户认证流程

Closes #123
```

### 2. PR 审查清单
- [ ] 代码符合项目风格指南
- [ ] 新增功能有测试覆盖
- [ ] 文档已更新
- [ ] 没有引入安全漏洞
- [ ] 性能影响已评估

### 3. 版本标签管理
```bash
# 创建版本标签
git tag -a v1.0.0 -m "版本1.0.0正式发布"

# 推送到远程
git push origin v1.0.0

# 查看所有标签
git tag
```

## 🎯 快速参考

### 常用命令
```bash
# 状态查看
git status
git log --oneline --graph -10

# 分支操作
git branch
git checkout <branch>
git merge <branch>

# 远程操作
git pull
git push
git fetch

# 撤销操作
git reset --soft HEAD~1
git checkout -- <file>
```

### Git 配置别名
```bash
# 添加到 ~/.gitconfig
[alias]
  co = checkout
  ci = commit
  st = status
  br = branch
  lg = log --oneline --graph --all
  undo = reset --soft HEAD~1
  wip = !git add . && git commit -m "WIP"
```

## 🎉 总结

遵循本指南，你可以：
1. ✅ **成功上传** 项目到 GitHub
2. ✅ **规范管理** 代码版本和协作开发
3. ✅ **自动化** 测试和部署流程
4. ✅ **高效协作** 团队开发工作

项目现已在 GitHub 上安全存储，支持团队协作和持续集成！

---

*最后更新: 2026年3月19日*
*版本: 1.0.0*
*文档状态: 完整*