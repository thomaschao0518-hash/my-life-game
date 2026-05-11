#!/bin/bash

# My Life v4.3 快速安装脚本
# 作者: My Life Team
# 版本: 1.0.0

set -e  # 遇到错误立即退出

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 函数：打印带颜色的消息
print_message() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

print_success() {
    echo -e "${BLUE}[SUCCESS]${NC} $1"
}

# 检查命令是否存在
check_command() {
    if ! command -v $1 &> /dev/null; then
        print_error "$1 命令未找到，请先安装 $1"
        exit 1
    fi
}

# 检查 Node.js 版本
check_node_version() {
    local node_version=$(node -v | cut -d'v' -f2)
    local major_version=$(echo $node_version | cut -d'.' -f1)
    
    if [ $major_version -lt 18 ]; then
        print_error "Node.js 版本过低 (当前: $node_version，要求: >=18)"
        print_warning "请访问 https://nodejs.org 下载最新版本"
        exit 1
    fi
    
    print_message "Node.js 版本检查通过 ($node_version)"
}

# 主安装函数
main_install() {
    clear
    echo "=========================================="
    echo "    My Life v4.3 AI人生模拟游戏安装程序"
    echo "=========================================="
    echo ""
    
    # 1. 检查依赖
    print_message "步骤 1/5: 检查系统依赖..."
    check_command "node"
    check_command "npm"
    check_command "git"
    check_node_version
    
    # 2. 安装项目依赖
    print_message "步骤 2/5: 安装项目依赖..."
    if [ -f "package-lock.json" ]; then
        print_message "使用 package-lock.json 安装依赖..."
        npm ci
    else
        print_message "安装依赖..."
        npm install
    fi
    
    # 3. 配置环境变量
    print_message "步骤 3/5: 配置环境变量..."
    if [ -f ".env.local" ]; then
        print_warning ".env.local 文件已存在，跳过创建"
    else
        if [ -f ".env.example" ]; then
            cp .env.example .env.local
            print_message "已创建 .env.local 文件，请编辑此文件配置API密钥"
        else
            print_error ".env.example 文件未找到"
            exit 1
        fi
    fi
    
    # 4. 检查配置
    print_message "步骤 4/5: 检查必需配置..."
    
    # 检查 Supabase 配置
    if grep -q "your-project" .env.local; then
        print_warning "Supabase 配置未完成，请在 .env.local 中配置:"
        print_warning "  NEXT_PUBLIC_SUPABASE_URL"
        print_warning "  NEXT_PUBLIC_SUPABASE_ANON_KEY"
    fi
    
    # 检查 Claude API 配置
    if grep -q "your-claude-api-key" .env.local; then
        print_warning "Claude API 配置未完成，请在 .env.local 中配置 ANTHROPIC_API_KEY"
    fi
    
    # 检查 Stripe 配置
    if grep -q "your_stripe_secret_key" .env.local; then
        print_warning "Stripe 配置未完成，如需订阅功能请配置:"
        print_warning "  STRIPE_SECRET_KEY"
        print_warning "  STRIPE_PUBLISHABLE_KEY"
        print_warning "  STRIPE_WEBHOOK_SECRET"
    fi
    
    # 5. 启动服务器
    print_message "步骤 5/5: 启动开发服务器..."
    
    echo ""
    print_success "安装完成！"
    echo ""
    echo "=========================================="
    echo "下一步操作："
    echo "1. 编辑 .env.local 文件，配置所有API密钥"
    echo "2. 访问 Supabase (https://supabase.com) 创建数据库项目"
    echo "3. 执行数据库初始化：npm run supabase:init"
    echo "4. 启动服务器：npm run dev"
    echo "5. 访问 http://localhost:3000"
    echo "=========================================="
    echo ""
    
    # 询问是否立即启动服务器
    read -p "是否立即启动开发服务器？(y/n): " -n 1 -r
    echo ""
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        print_message "启动开发服务器..."
        npm run dev
    else
        print_message "手动启动命令：npm run dev"
    fi
}

# GitHub 上传辅助函数
github_setup() {
    clear
    echo "=========================================="
    echo "    My Life v4.3 GitHub 上传配置"
    echo "=========================================="
    echo ""
    
    print_message "检查 Git 配置..."
    
    # 检查是否已经是 Git 仓库
    if [ -d ".git" ]; then
        print_message "Git 仓库已初始化"
    else
        print_message "初始化 Git 仓库..."
        git init
        git add .
        git commit -m "初始提交: My Life v4.3 AI人生模拟游戏"
        print_success "Git 仓库初始化完成"
    fi
    
    echo ""
    echo "GitHub 上传步骤："
    echo ""
    echo "1. 访问 https://github.com 并登录"
    echo "2. 点击右上角 '+' → 'New repository'"
    echo "3. 输入仓库名称: my-life-v4"
    echo "4. 描述: 'AI人生模拟游戏，基于Claude AI的现实主义人生叙事系统'"
    echo "5. 选择公开(Public)或私有(Private)"
    echo "6. 不要初始化 README（项目已有README）"
    echo "7. 点击 'Create repository'"
    echo ""
    echo "8. 复制仓库URL（格式: https://github.com/your-username/my-life-v4.git）"
    echo ""
    
    read -p "请输入GitHub仓库URL: " github_url
    
    if [ -z "$github_url" ]; then
        print_error "仓库URL不能为空"
        exit 1
    fi
    
    # 添加远程仓库
    print_message "添加远程仓库..."
    git remote add origin "$github_url"
    
    # 重命名分支
    print_message "配置主分支..."
    git branch -M main
    
    # 推送代码
    print_message "推送代码到 GitHub..."
    git push -u origin main
    
    if [ $? -eq 0 ]; then
        print_success "代码已成功推送到 GitHub！"
        echo ""
        echo "访问仓库: $github_url"
    else
        print_error "推送失败，请检查网络连接和仓库权限"
    fi
}

# 显示帮助信息
show_help() {
    echo "用法: $0 [选项]"
    echo ""
    echo "选项:"
    echo "  install     安装项目（默认）"
    echo "  github      配置GitHub上传"
    echo "  help        显示此帮助信息"
    echo ""
    echo "示例:"
    echo "  $0 install    # 安装项目"
    echo "  $0 github     # 配置GitHub上传"
    echo ""
}

# 主函数
main() {
    case "$1" in
        "install")
            main_install
            ;;
        "github")
            github_setup
            ;;
        "help"|"--help"|"-h")
            show_help
            ;;
        *)
            main_install
            ;;
    esac
}

# 执行主函数
main "$@"