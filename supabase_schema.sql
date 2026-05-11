-- My Life v4.3 Supabase Database Schema
-- Based on PRD section 6.1

-- 游戏档案表
CREATE TABLE game_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  player_name TEXT NOT NULL,
  birth_year INTEGER NOT NULL CHECK (birth_year BETWEEN 1950 AND 2005),
  note TEXT,
  status TEXT DEFAULT 'active' CHECK (status IN ('active','completed','paused')),
  
  -- DNA档案
  dna JSONB NOT NULL,
  
  -- 隐藏天赋
  talents JSONB DEFAULT '[]',
  
  -- 当前状态
  current_year INTEGER,
  current_age INTEGER,
  location TEXT,
  career TEXT,
  
  -- 六维属性
  attributes JSONB NOT NULL DEFAULT '{"energy":78,"wealth":18,"health":88,"skill":40,"reputation":10,"happiness":58}',
  
  -- 人格四维
  personality JSONB NOT NULL DEFAULT '{"risk":32,"discipline":68,"vision":54,"emotion":62}',
  
  -- 家庭状态
  family JSONB DEFAULT '{"marriage":"single","spouse":null,"children":[]}',
  
  -- 终局报告
  final_report JSONB,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 决策记录表
CREATE TABLE decisions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  game_id UUID REFERENCES game_profiles(id) ON DELETE CASCADE,
  year INTEGER NOT NULL,
  age INTEGER NOT NULL,
  location TEXT,
  career TEXT,
  choice TEXT NOT NULL,
  summary TEXT,
  attributes_before JSONB,
  attributes_after JSONB,
  personality_after JSONB,
  family_snapshot JSONB,
  world_news TEXT,
  talent_revealed TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 对话历史表（用于多轮上下文）
CREATE TABLE conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  game_id UUID REFERENCES game_profiles(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('user','assistant','system')),
  content TEXT NOT NULL,
  sync_data JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 用户订阅表
CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  plan TEXT NOT NULL CHECK (plan IN ('free','basic','pro','unlimited')),
  status TEXT DEFAULT 'active',
  stripe_subscription_id TEXT,
  games_used INTEGER DEFAULT 0,
  games_limit INTEGER DEFAULT 1,
  started_at TIMESTAMPTZ DEFAULT NOW(),
  expires_at TIMESTAMPTZ
);

-- RLS策略
ALTER TABLE game_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE decisions ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;

-- 游戏档案RLS策略
CREATE POLICY "用户只能访问自己的档案" ON game_profiles
  FOR ALL USING (auth.uid() = user_id);

-- 决策RLS策略
CREATE POLICY "用户只能访问自己游戏的决策" ON decisions
  FOR ALL USING (
    EXISTS (SELECT 1 FROM game_profiles WHERE id = game_id AND user_id = auth.uid())
  );

-- 对话RLS策略
CREATE POLICY "用户只能访问自己游戏的对话" ON conversations
  FOR ALL USING (
    EXISTS (SELECT 1 FROM game_profiles WHERE id = game_id AND user_id = auth.uid())
  );

-- 订阅RLS策略
CREATE POLICY "用户只能访问自己的订阅" ON subscriptions
  FOR ALL USING (auth.uid() = user_id);

-- 创建更新触发器
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_game_profiles_updated_at 
  BEFORE UPDATE ON game_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- 创建索引以提高查询性能
CREATE INDEX idx_game_profiles_user_id ON game_profiles(user_id);
CREATE INDEX idx_game_profiles_status ON game_profiles(status);
CREATE INDEX idx_decisions_game_id ON decisions(game_id);
CREATE INDEX idx_conversations_game_id ON conversations(game_id);
CREATE INDEX idx_subscriptions_user_id ON subscriptions(user_id);