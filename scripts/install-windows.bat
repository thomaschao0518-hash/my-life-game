@echo off
chcp 65001 >nul
setlocal enabledelayedexpansion

REM ==========================================
REM My Life v4.3 Windows 安装脚本
REM 作者: My Life Team
REM 版本: 1.0.0
REM ==========================================

title My Life v4.3 安装程序
color 0A

echo.
echo ==========================================
echo      My Life v4.3 AI人生模拟游戏安装程序
echo ==========================================
echo.

REM 检查 Node.js 是否安装
echo [步骤 1/5] 检查系统依赖...
echo.

where node >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo [错误] Node.js 未安装！
    echo.
    echo 请访问 https://nodejs.org 下载并安装 Node.js (版本 ^>=18)
    echo 安装完成后重新运行此脚本。
    echo.
    pause
    exit /b 1
)

REM 检查 Node.js 版本
for /f "tokens=1 delims=." %%i in ('node -v') do set "node_version=%%i"
set "node_version=!node_version:~1!"
if !node_version! LSS 18 (
    echo [错误] Node.js 版本过低 (当前: v!node_version!，要求: ^>=18)
    echo.
    echo 请升级 Node.js 版本。
    echo.
    pause
    exit /b 1
)
echo [信息] Node.js 版本检查通过 (v!node_version!)
echo.

REM 检查 npm 是否安装
where npm >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo [错误] npm 未安装！
    echo.
    pause
    exit /b 1
)
echo [信息] npm 检查通过
echo.

REM 2. 安装项目依赖
echo [步骤 2/5] 安装项目依赖...
echo.
if exist package-lock.json (
    echo [信息] 使用 package-lock.json 安装依赖...
    call npm ci
) else (
    echo [信息] 安装依赖...
    call npm install
)

if %ERRORLEVEL% neq 0 (
    echo [错误] 依赖安装失败！
    echo.
    pause
    exit /b 1
)
echo [信息] 依赖安装完成
echo.

REM 3. 配置环境变量
echo [步骤 3/5] 配置环境变量...
echo.
if exist .env.local (
    echo [警告] .env.local 文件已存在，跳过创建
) else (
    if exist .env.example (
        copy .env.example .env.local >nul
        echo [信息] 已创建 .env.local 文件
        echo.
        echo ==========================================
        echo 请编辑以下文件配置 API 密钥：
        echo   d:\00_MyWorld\Mylife4\.env.local
        echo.
        echo 必需配置：
        echo   1. Supabase 数据库 (https://supabase.com)
        echo   2. Claude API 密钥 (https://console.anthropic.com)
        echo   3. Stripe 支付 (可选，https://stripe.com)
        echo ==========================================
        echo.
    ) else (
        echo [错误] .env.example 文件未找到！
        echo.
        pause
        exit /b 1
    )
)

REM 4. 检查配置
echo [步骤 4/5] 检查必需配置...
echo.
set "missing_config=0"

REM 检查 Supabase 配置
findstr /C:"your-project" .env.local >nul 2>nul
if %ERRORLEVEL% equ 0 (
    echo [警告] Supabase 配置未完成
    set "missing_config=1"
)

REM 检查 Claude API 配置
findstr /C:"your-claude-api-key" .env.local >nul 2>nul
if %ERRORLEVEL% equ 0 (
    echo [警告] Claude API 配置未完成
    set "missing_config=1"
)

if !missing_config! equ 1 (
    echo.
    echo ==========================================
    echo 警告：必需的服务配置未完成！
    echo.
    echo 请编辑 .env.local 文件并配置：
    echo.
    echo 1. Supabase (数据库和用户认证):
    echo   访问 https://supabase.com 创建项目
    echo   复制项目URL和API密钥
    echo.
    echo 2. Claude AI (AI功能):
    echo   访问 https://console.anthropic.com 注册
    echo   获取API密钥
    echo.
    echo 3. Stripe (订阅功能，可选):
    echo   访问 https://stripe.com 注册商家账户
    echo   获取API密钥
    echo ==========================================
    echo.
)

REM 5. 完成提示
echo [步骤 5/5] 安装完成！
echo.
echo ==========================================
echo 恭喜！My Life v4.3 安装完成！
echo.
echo 下一步操作：
echo.
echo 1. 编辑 .env.local 文件配置API密钥
echo 2. 访问 Supabase 创建数据库项目
echo 3. 执行数据库初始化：
echo     打开新的命令行窗口
echo     进入项目目录：cd d:\00_MyWorld\Mylife4
echo     运行：npm run supabase:init
echo 4. 启动服务器：npm run dev
echo 5. 访问 http://localhost:3000
echo.
echo 测试账号：
echo     邮箱：test@example.com
echo     密码：password123
echo ==========================================
echo.

REM 询问是否启动服务器
set /p start_server="是否立即启动开发服务器？(y/n): "
if /i "!start_server!"=="y" (
    echo.
    echo [信息] 启动开发服务器...
    echo 按 Ctrl+C 停止服务器
    echo.
    call npm run dev
) else (
    echo.
    echo [信息] 手动启动命令：npm run dev
    echo.
)

pause