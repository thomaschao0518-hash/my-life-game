import { createClient } from '@supabase/supabase-js';
import type { Database } from './database.types';

// Supabase环境变量配置
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase environment variables are not set');
}

// 创建Supabase客户端
export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

// 数据库操作工具类
export class GameDB {
  // 获取当前用户
  static async getCurrentUser() {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error) throw error;
    return user;
  }

  // 创建新游戏档案
  static async createGame(profileData: any) {
    const user = await this.getCurrentUser();
    if (!user) throw new Error('User not authenticated');

    const { data, error } = await supabase
      .from('game_profiles')
      .insert({
        user_id: user.id,
        player_name: profileData.playerName,
        birth_year: profileData.birthYear,
        note: profileData.note || '',
        status: 'active',
        dna: profileData.dna,
        talents: profileData.talents || [],
        current_year: profileData.currentYear || profileData.birthYear + 18, // 高考年份
        current_age: profileData.currentAge || 18,
        location: profileData.location || '未知',
        career: profileData.career || '学生',
        attributes: profileData.attributes || {
          energy: 78,
          wealth: 18,
          health: 88,
          skill: 40,
          reputation: 10,
          happiness: 58,
        },
        personality: profileData.personality || {
          risk: 32,
          discipline: 68,
          vision: 54,
          emotion: 62,
        },
        family: profileData.family || {
          marriage: 'single',
          spouse: null,
          children: [],
        },
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  // 获取用户所有游戏档案
  static async getUserGames() {
    const user = await this.getCurrentUser();
    if (!user) throw new Error('User not authenticated');

    const { data, error } = await supabase
      .from('game_profiles')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  }

  // 获取单个游戏档案
  static async getGame(gameId: string) {
    const { data, error } = await supabase
      .from('game_profiles')
      .select('*')
      .eq('id', gameId)
      .single();

    if (error) throw error;
    return data;
  }

  // 获取游戏档案并验证用户所有权（用于API权限验证）
  static async getGameWithOwnership(gameId: string, userId: string) {
    const { data, error } = await supabase
      .from('game_profiles')
      .select('*')
      .eq('id', gameId)
      .eq('user_id', userId)
      .single();

    if (error) {
      // 如果没有找到记录或用户ID不匹配
      return null;
    }
    return data;
  }

  // 更新游戏档案
  static async updateGame(gameId: string, updates: any) {
    const { data, error } = await supabase
      .from('game_profiles')
      .update(updates)
      .eq('id', gameId)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  // 保存决策记录
  static async saveDecision(decisionData: any) {
    const { data, error } = await supabase
      .from('decisions')
      .insert({
        game_id: decisionData.gameId,
        year: decisionData.year,
        age: decisionData.age,
        location: decisionData.location,
        career: decisionData.career,
        choice: decisionData.choice,
        summary: decisionData.summary,
        attributes_before: decisionData.attributesBefore,
        attributes_after: decisionData.attributesAfter,
        personality_after: decisionData.personalityAfter,
        family_snapshot: decisionData.familySnapshot,
        world_news: decisionData.worldNews,
        talent_revealed: decisionData.talentRevealed,
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  // 获取游戏决策历史
  static async getDecisions(gameId: string, limit = 20) {
    const { data, error } = await supabase
      .from('decisions')
      .select('*')
      .eq('game_id', gameId)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) throw error;
    return data;
  }

  // 保存对话记录
  static async saveConversation(conversationData: any) {
    const { data, error } = await supabase
      .from('conversations')
      .insert({
        game_id: conversationData.gameId,
        role: conversationData.role,
        content: conversationData.content,
        sync_data: conversationData.syncData,
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  // 获取游戏对话历史
  static async getConversations(gameId: string, limit = 20) {
    const { data, error } = await supabase
      .from('conversations')
      .select('*')
      .eq('game_id', gameId)
      .order('created_at', { ascending: true })
      .limit(limit);

    if (error) throw error;
    return data;
  }

  // 获取用户订阅信息
  static async getUserSubscription() {
    const user = await this.getCurrentUser();
    if (!user) return null;

    const { data, error } = await supabase
      .from('subscriptions')
      .select('*')
      .eq('user_id', user.id)
      .eq('status', 'active')
      .single();

    if (error) {
      // 用户可能没有订阅，返回免费套餐
      return {
        plan: 'free',
        games_used: 0,
        games_limit: 1,
        status: 'active',
      };
    }

    return data;
  }

  // 更新游戏为终局状态
  static async markGameAsCompleted(gameId: string, finalReport: any) {
    const { data, error } = await supabase
      .from('game_profiles')
      .update({
        status: 'completed',
        final_report: finalReport,
      })
      .eq('id', gameId)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  // 检查用户是否可以创建新游戏
  static async canCreateNewGame(): Promise<{ canCreate: boolean; reason?: string }> {
    const subscription = await this.getUserSubscription();
    const games = await this.getUserGames();

    if (!subscription) {
      return { canCreate: false, reason: '用户未认证' };
    }

    const activeGames = games?.filter(g => g.status === 'active').length || 0;
    const totalGames = games?.length || 0;

    // 免费套餐只能有1个游戏
    if (subscription.plan === 'free') {
      if (totalGames >= subscription.games_limit) {
        return { canCreate: false, reason: '免费套餐限制：只能创建1个游戏' };
      }
      return { canCreate: true };
    }

    // 付费套餐检查
    if (activeGames >= subscription.games_limit) {
      return { canCreate: false, reason: `已达到${subscription.plan}套餐的游戏数量限制` };
    }

    return { canCreate: true };
  }
}