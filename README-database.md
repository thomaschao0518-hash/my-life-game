# My Life v4.3 - Supabase 数据库配置指南

## 概述

本文档指导如何设置和配置 My Life v4.3 项目所需的 Supabase 数据库。

## 步骤1：创建 Supabase 项目

1. 访问 [https://supabase.com](https://supabase.com) 并登录
2. 点击 "New Project" 创建新项目
3. 填写项目信息：
   - Name: `my-life-v4` (或你喜欢的名称)
   - Database Password: 设置安全的数据库密码
   - Region: 选择离你最近的区域（如 `ap-southeast-1`）
   - Pricing Plan: 选择免费计划

## 步骤2：创建数据库表

1. 在 Supabase 控制台中，点击左侧菜单的 "SQL Editor"
2. 点击 "New query"
3. 复制 `supabase_schema.sql` 文件的内容到编辑器中
4. 点击 "Run" 执行 SQL 语句

这将创建以下表：
- `game_profiles` - 游戏档案表
- `decisions` - 决策记录表  
- `conversations` - 对话历史表
- `subscriptions` - 用户订阅表

## 步骤3：获取 API 密钥

1. 在 Supabase 控制台中，点击左侧菜单的 "Settings" > "API"
2. 复制以下信息：
   - **Project URL**: 作为 `NEXT_PUBLIC_SUPABASE_URL`
   - **anon/public key**: 作为 `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## 步骤4：配置环境变量

创建 `.env.local` 文件（在项目根目录）：

```bash
NEXT_PUBLIC_SUPABASE_URL=你的项目URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=你的匿名密钥
ANTHROPIC_API_KEY=你的Claude API密钥（可选，后续配置）
```

## 步骤5：生成 TypeScript 类型

在项目根目录运行：

```bash
# 安装Supabase CLI
npm install -g supabase

# 生成TypeScript类型
npx supabase gen types typescript --project-id 你的项目ID > database.types.ts

# 或者使用项目URL和密钥
npx supabase gen types typescript --project-id "$(echo $NEXT_PUBLIC_SUPABASE_URL | cut -d'.' -f1 | cut -d'/' -f3)" > database.types.ts
```

## 数据库表结构说明

### 1. game_profiles (游戏档案表)

存储玩家的完整游戏档案，包括：
- 基础信息：玩家姓名、出生年份、状态
- DNA档案：兴趣、认知风格、学科能力、家庭资源等
- 当前状态：年份、年龄、地点、职业
- 六维属性：精力、财富、健康、技能、声望、幸福感
- 人格四维：风险、纪律、远见、情感
- 家庭状态：婚姻、配偶、子女
- 终局报告

### 2. decisions (决策记录表)

记录玩家在游戏中的每一次决策：
- 决策上下文：年份、年龄、地点、职业
- 决策内容：选择、影响摘要
- 前后状态变化：属性变化、人格变化
- 家庭快照、世界快照、天赋揭示

### 3. conversations (对话历史表)

存储与 Claude AI 的对话历史，用于维护多轮上下文：
- 对话角色：user/assistant/system
- 对话内容
- SYNC数据块（游戏状态同步）

### 4. subscriptions (用户订阅表)

管理用户订阅状态：
- 订阅计划：free/basic/pro/unlimited
- 游戏使用情况：已使用游戏数、游戏限制
- Stripe订阅ID
- 订阅有效期

## 行级安全策略 (RLS)

数据库配置了严格的行级安全策略：
- 用户只能访问自己的游戏档案
- 用户只能访问自己游戏的决策记录
- 用户只能访问自己游戏的对话历史
- 用户只能访问自己的订阅信息

## 数据完整性约束

1. **出生年份范围**：1950-2005
2. **状态限制**：active/completed/paused
3. **订阅计划限制**：free/basic/pro/unlimited
4. **对话角色限制**：user/assistant/system

## 索引优化

为常用查询字段创建了索引：
- `game_profiles.user_id` - 用户游戏查询
- `game_profiles.status` - 状态过滤
- `decisions.game_id` - 游戏决策查询
- `conversations.game_id` - 游戏对话查询
- `subscriptions.user_id` - 用户订阅查询

## 触发器

- `update_game_profiles_updated_at` - 自动更新 `updated_at` 时间戳

## 测试数据插入

如果需要测试数据，可以在 SQL Editor 中运行：

```sql
-- 插入测试游戏档案（需要先有用户）
INSERT INTO game_profiles (
  user_id, player_name, birth_year, status, dna, attributes, personality, family
) VALUES (
  '用户ID',
  '测试玩家',
  1990,
  'active',
  '{"interests":["R","E"],"cognitiveStyle":"B","academics":{"math":85,"science":78,"chinese":92,"english":88,"history":75},"familyResources":{"wealth":65,"connections":70,"education":80},"gaokaoScore":625,"gaokaoTotal":750,"lifeGoal":"C"}',
  '{"energy":78,"wealth":18,"health":88,"skill":40,"reputation":10,"happiness":58}',
  '{"risk":32,"discipline":68,"vision":54,"emotion":62}',
  '{"marriage":"single","spouse":null,"children":[]}'
);
```

## 故障排除

### 常见问题

1. **RLS策略错误**：确保用户已登录且尝试访问的数据属于该用户
2. **JSONB字段格式错误**：确保插入的JSON数据格式正确
3. **外键约束错误**：确保引用的游戏ID存在
4. **环境变量未设置**：检查 `.env.local` 文件是否已创建且内容正确

### 验证数据库连接

创建简单的测试脚本来验证数据库连接：

```typescript
// test-db-connection.ts
import { supabase } from './supabase-client';

async function testConnection() {
  try {
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    console.log('Supabase连接成功');
    console.log('Session:', data.session);
  } catch (error) {
    console.error('Supabase连接失败:', error);
  }
}

testConnection();
```

## 后续步骤

1. 设置完数据库后，继续配置 Claude API
2. 创建前端界面
3. 实现游戏逻辑
4. 测试完整流程

## 技术支持

如果遇到问题，请：
1. 检查 Supabase 控制台中的错误日志
2. 验证环境变量是否正确
3. 确保 SQL 脚本已正确执行
4. 查阅 [Supabase 文档](https://supabase.com/docs)