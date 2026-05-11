// My Life v4.3 TypeScript Types
// Based on PRD section 3.1-3.4

// ===== 游戏核心类型 =====

export interface Game {
  // 基础标识
  id: string;                    // 唯一ID
  user_id: string;              // 用户ID
  dna_profile_id: string;       // DNA档案ID
  player_name: string;          // 玩家姓名
  status: 'active' | 'completed' | 'paused';
  difficulty: Difficulty;        // 游戏难度
  created_at: string;           // ISO 8601
  updated_at: string;           // ISO 8601
  completed_at?: string;        // 完成时间（ISO 8601）

  // 游戏状态（存储在JSONB或game_profiles表中）
  game_state: GameState;

  // PRD top-level fields — also exposed directly for page convenience
  current_age?: number;
  current_year?: number;
  birth_year?: number;
  location?: string;
  career?: string;
  final_report?: FinalReport | null;
}

export type Difficulty = 'easy' | 'normal' | 'hard' | 'realistic';

export interface GameState {
  // 基础信息
  current_age: number;           // 当前年龄
  current_year: number;          // 当前年份
  current_era: string;           // 当前时代
  current_round: number;         // 当前轮数
  current_scene: string;         // 当前场景
  current_location: string;      // 当前位置
  target_age: number;            // 目标年龄
  game_difficulty: Difficulty;   // 游戏难度

  // 属性系统
  attributes: AttributeSet;
  attributes_trends?: Record<string, 'up' | 'down' | 'stable'>; // 属性变化趋势
  
  // 人格系统
  personality: PersonalitySet;
  
  // 职业与社交
  career?: string;               // 当前职业
  achievements?: number;         // 成就数量
  major_decisions?: number;      // 重大决策数量
  events_experienced?: number;   // 经历事件数量

  // 天赋系统
  talent_revealed?: string;      // 已揭示的天赋
  talent_revealed_at?: number;   // 天赋揭示年份

  // 聊天历史
  chat_history: ChatMessage[];

  // 终局报告（仅当游戏完成时）
  final_report?: FinalReport;
}

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;            // ISO 8601
  sync_blocks?: SyncData;       // 同步数据
}

// ===== 玩家档案类型 =====

export interface PlayerProfile {
  // 基础标识
  id: string;                    // 唯一ID
  user_id: string;              // 用户ID
  playerName: string;           // 玩家姓名
  birthYear: number;            // 出生年份
  note: string;                 // 游戏备注
  createdAt: string;            // ISO 8601
  lastUpdated: string;          // ISO 8601
  status: 'active' | 'completed' | 'paused';

  // DNA档案
  dna: {
    interests: ('R'|'I'|'A'|'S'|'E'|'C')[];  // 2个
    cognitiveStyle: 'A'|'B'|'C'|'D';
    academics: {
      math: number;              // 0-100
      science: number;
      chinese: number;
      english: number;
      history: number;
    };
    familyResources: {
      wealth: number;            // 0-100
      connections: number;
      education: number;
    };
    gaokaoScore: number;         // 实际分数
    gaokaoTotal: number;         // 满分（因年代省份不同）
    lifeGoal: 'A'|'B'|'C'|'D'|'E';
  };

  // 隐藏天赋
  talents: {
    name: string;
    description: string;
    revealed: boolean;
    revealedAt?: number;         // 年份
  }[];

  // 当前状态
  currentYear: number;
  currentAge: number;
  location: string;
  career: string;

  // 六维属性
  attributes: AttributeSet;

  // 人格四维
  personality: PersonalitySet;

  // 家庭状态
  family: {
    marriage: 'single'|'dating'|'married'|'divorced'|'widowed';
    spouse: {
      name: string;
      profession: string;
      city: string;
      description: string;
    } | null;
    children: {
      birthYear: number;
      gender: 'male'|'female';
      notes: string;
    }[];
  };

  // 终局报告
  finalReport: FinalReport | null;
}

// ===== 数据结构类型 =====

export interface Decision {
  id: string;
  game_id: string;
  year: number;
  age: number;
  location: string;
  career: string;
  choice: string;                // 玩家的选择描述
  summary: string;               // 一句话影响摘要
  attributesBefore: AttributeSet;
  attributesAfter: AttributeSet;
  personalityAfter: PersonalitySet;
  familySnapshot: FamilyState;
  worldNews: string;
  talentRevealed: string | null;
  createdAt: string;             // ISO 8601
}

export interface Conversation {
  id: string;
  game_id: string;
  role: 'user'|'assistant'|'system';
  content: string;
  sync_data: SyncData | null;
  createdAt: string;
}

export interface Subscription {
  id: string;
  user_id: string;
  plan: 'free'|'basic'|'pro'|'unlimited';
  status: string;
  stripe_subscription_id: string | null;
  games_used: number;
  games_limit: number;
  started_at: string;
  expires_at: string | null;
}

// ===== 属性与人格类型 =====

export interface AttributeSet {
  energy: number;                // 0-100
  wealth: number;                // 0-100
  health: number;                // 0-100
  skill: number;                 // 0-100
  reputation: number;            // 0-100
  happiness: number;             // 0-100
}

export interface PersonalitySet {
  risk: number;                  // 0-100
  discipline: number;            // 0-100
  vision: number;                // 0-100
  emotion: number;               // 0-100
}

export interface FamilyState {
  marriage: string;
  spouse: string;
  children: string;
}

// ===== SYNC_BLOCK 相关类型 =====

export interface SyncData {
  gameId: string;
  year: number;                  // 1950-2100
  age: number;                   // 0-120
  location: string;
  decision: string;
  summary: string;               // 最大100字符
  career: string;
  worldNews: string;
  talentRevealed: string | null;
  attributes: AttributeSet;
  personality: PersonalitySet;
  family: FamilyState;
  finalReport?: FinalReport | null;
}

export interface SyncBlockProcessorResult {
  success: boolean;
  error?: string;
  gameUpdated?: boolean;
  decisionSaved?: boolean;
  conversationSaved?: boolean;
  talentRevealed?: boolean;
  gameCompleted?: boolean;
  summary?: string;
}

// ===== 终局报告类型 =====

export interface FinalReport {
  grade: 'S'|'A+'|'A'|'A-'|'B+'|'B'|'B-'|'C';
  rating: string;                // 100-150字终局评价
  keyMoments: {
    year: number;
    event: string;
    impact: 'positive'|'negative'|'neutral';
  }[];
  successFactors: string[];
  failureFactors: string[];
  personalityEval: string;
  advice: string[];              // 3-5条"如果重来"建议
  finalAttributes: AttributeSet;
  totalDecisions: number;
  gameYears: number;             // 游戏跨越的年数
  generatedAt: string;
}

// ===== 请求/响应类型 =====

// 创建游戏请求接口
export interface CreateGameRequest {
  playerName: string;
  birthYear: number;
  note?: string;
  dna: {
    interests: ('R'|'I'|'A'|'S'|'E'|'C')[];
    cognitiveStyle: 'A'|'B'|'C'|'D';
    academics: {
      math: number;
      science: number;
      chinese: number;
      english: number;
      history: number;
    };
    familyResources: {
      wealth: number;
      connections: number;
      education: number;
    };
    gaokaoScore: number;
    gaokaoTotal: number;
    lifeGoal: 'A'|'B'|'C'|'D'|'E';
  };
}

// AI聊天请求接口
export interface ChatRequest {
  message: string;
  choice?: string; // A/B/C/D
}

// AI聊天响应接口
export interface ChatResponse {
  content: string;
  syncData: SyncData | null;
}

// SYNC_BLOCK处理请求
export interface SyncBlockProcessRequest {
  gameId: string;
  rawMessage: string;
  syncData: SyncData;
}

// SYNC_BLOCK处理响应
export interface SyncBlockProcessResponse {
  success: boolean;
  result?: SyncBlockProcessorResult;
  error?: string;
}

// ===== 用户认证类型 =====

export interface User {
  id: string;
  email: string;
  name?: string;
  avatar_url?: string;
  bio?: string;
  created_at: string;
  last_sign_in_at?: string;
}

export interface AuthResponse {
  success: boolean;
  user?: User;
  error?: string;
}

// ===== 工具函数类型 =====

export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}