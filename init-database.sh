#!/bin/bash

echo "My Life v4.3 数据库初始化脚本"
echo "=============================="

echo ""
echo "步骤1: 访问 https://supabase.com 创建新项目"
echo "步骤2: 在Supabase控制台中打开SQL编辑器"
echo "步骤3: 复制以下SQL内容到SQL编辑器中执行："
echo ""
cat supabase_schema.sql
echo ""
echo "步骤4: 获取Supabase项目URL和API密钥："
echo "   - 在Settings > API中查找"
echo "   - 复制 Project URL 作为 NEXT_PUBLIC_SUPABASE_URL"
echo "   - 复制 anon/public key 作为 NEXT_PUBLIC_SUPABASE_ANON_KEY"
echo ""
echo "步骤5: 配置环境变量："
echo "   创建 .env.local 文件并添加："
echo "   NEXT_PUBLIC_SUPABASE_URL=你的项目URL"
echo "   NEXT_PUBLIC_SUPABASE_ANON_KEY=你的匿名密钥"
echo ""
echo "步骤6: 生成TypeScript类型："
echo "   npx supabase gen types typescript --project-id 你的项目ID > database.types.ts"
echo ""

echo "初始化完成！"