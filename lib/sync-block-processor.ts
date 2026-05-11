import { SyncData, Game, Decision, Conversation, SyncBlockProcessorResult } from '@/types';
import { supabase } from '@/supabase-client';
import SyncBlockParser from './sync-block-parser';

/**
 * SYNC_BLOCK处理器 - 负责将解析后的SYNC_BLOCK数据同步到数据库
 * 
 * 功能包括：
 * 1. 更新游戏状态
 * 2. 记录决策历史
 * 3. 保存对话记录
 * 4. 触发相关事件（天赋揭示、终局等）
 */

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

export class SyncBlockProcessor {
  private gameId: string;
  private userId: string;

  constructor(gameId: string, userId: string) {
    this.gameId = gameId;
    this.userId = userId;
  }

  /**
   * 处理SYNC_BLOCK数据并同步到数据库
   */
  async processSyncBlock(syncData: SyncData, rawMessage: string): Promise<SyncBlockProcessorResult> {
    try {
      console.log('开始处理SYNC_BLOCK:', syncData.gameId);

      // 验证游戏所有权
      const gameValid = await this.validateGameOwnership();
      if (!gameValid) {
        return {
          success: false,
          error: '游戏不存在或无权访问'
        };
      }

      // 获取当前游戏状态
      const currentGame = await this.getCurrentGameState();
      if (!currentGame) {
        return {
          success: false,
          error: '无法获取当前游戏状态'
        };
      }

      const results: SyncBlockProcessorResult = {
        success: true
      };

      // 1. 更新游戏状态
      const gameUpdated = await this.updateGameState(currentGame, syncData);
      if (gameUpdated) {
        results.gameUpdated = true;
      }

      // 2. 保存决策记录
      const decisionSaved = await this.saveDecisionRecord(syncData, currentGame);
      if (decisionSaved) {
        results.decisionSaved = true;
      }

      // 3. 保存对话记录（包括SYNC_BLOCK数据）
      const conversationSaved = await this.saveConversation(rawMessage, syncData);
      if (conversationSaved) {
        results.conversationSaved = true;
      }

      // 4. 检查天赋揭示
      if (syncData.talentRevealed) {
        const talentRevealed = await this.processTalentRevelation(syncData.talentRevealed);
        if (talentRevealed) {
          results.talentRevealed = true;
        }
      }

      // 5. 检查终局条件
      if (syncData.finalReport) {
        const gameCompleted = await this.processGameCompletion(syncData);
        if (gameCompleted) {
          results.gameCompleted = true;
        }
      }

      // 生成处理摘要
      results.summary = this.generateProcessingSummary(results, syncData);

      console.log('SYNC_BLOCK处理完成:', results.summary);
      return results;

    } catch (error) {
      console.error('SYNC_BLOCK处理失败:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : '未知错误'
      };
    }
  }

  /**
   * 验证游戏所有权
   */
  private async validateGameOwnership(): Promise<boolean> {
    try {
      const { data, error } = await supabase
        .from('game_profiles')
        .select('id')
        .eq('id', this.gameId)
        .eq('user_id', this.userId)
        .single();

      if (error || !data) {
        return false;
      }

      return true;
    } catch (error) {
      console.error('验证游戏所有权失败:', error);
      return false;
    }
  }

  /**
   * 获取当前游戏状态
   */
  private async getCurrentGameState(): Promise<Game | null> {
    try {
      const { data, error } = await supabase
        .from('game_profiles')
        .select('*')
        .eq('id', this.gameId)
        .single();

      if (error) {
        console.error('获取游戏状态失败:', error);
        return null;
      }

      return data as Game;
    } catch (error) {
      console.error('获取游戏状态异常:', error);
      return null;
    }
  }

  /**
   * 更新游戏状态
   */
  private async updateGameState(currentGame: Game, syncData: SyncData): Promise<boolean> {
    try {
      // 计算属性变化趋势
      const attributeTrends = SyncBlockParser.getAttributeTrend(
        syncData.attributes,
        currentGame.game_state?.attributes || null
      );

      // 计算新回合数
      const currentRound = currentGame.game_state?.current_round || 1;
      const newRound = currentRound + 1;

      // 构建更新后的游戏状态
      const updatedGameState = {
        current_age: syncData.age,
        current_year: syncData.year,
        current_era: this.determineEra(syncData.year),
        current_round: newRound,
        current_scene: syncData.location || currentGame.game_state?.current_scene || '',
        current_location: syncData.location || '',
        target_age: 100, // 默认目标年龄
        game_difficulty: currentGame.difficulty || 'normal',
        attributes: syncData.attributes,
        attributes_trends: attributeTrends,
        personality: syncData.personality,
        career: syncData.career || '',
        achievements: currentGame.game_state?.achievements || 0,
        major_decisions: (currentGame.game_state?.major_decisions || 0) + 1,
        events_experienced: (currentGame.game_state?.events_experienced || 0) + 1,
        chat_history: [
          ...(currentGame.game_state?.chat_history || []),
          {
            role: 'assistant',
            content: SyncBlockParser.extractTextContent(JSON.stringify(syncData)),
            timestamp: new Date().toISOString(),
            sync_blocks: syncData
          }
        ]
      };

      // 如果有天赋揭示，更新天赋状态
      if (syncData.talentRevealed) {
        updatedGameState['talent_revealed'] = syncData.talentRevealed;
        updatedGameState['talent_revealed_at'] = syncData.year;
      }

      // 如果有终局报告，标记游戏完成
      if (syncData.finalReport) {
        updatedGameState['status'] = 'completed';
        updatedGameState['completed_at'] = new Date().toISOString();
        updatedGameState['final_report'] = syncData.finalReport;
      }

      // 更新数据库
      const { error } = await supabase
        .from('game_profiles')
        .update({
          game_state: updatedGameState,
          updated_at: new Date().toISOString(),
          ...(syncData.finalReport && {
            status: 'completed',
            completed_at: new Date().toISOString()
          })
        })
        .eq('id', this.gameId);

      if (error) {
        console.error('更新游戏状态失败:', error);
        return false;
      }

      return true;
    } catch (error) {
      console.error('更新游戏状态异常:', error);
      return false;
    }
  }

  /**
   * 根据年份确定时代
   */
  private determineEra(year: number): string {
    if (year < 1978) return '计划经济时代';
    if (year < 1992) return '改革开放初期';
    if (year < 2001) return '市场经济确立期';
    if (year < 2008) return '加入WTO时期';
    if (year < 2012) return '后金融危机时代';
    if (year < 2018) return '移动互联网时代';
    if (year < 2020) return '中美贸易战时期';
    if (year < 2023) return '后疫情时代';
    return 'AI与数字经济时代';
  }

  /**
   * 保存决策记录
   */
  private async saveDecisionRecord(syncData: SyncData, currentGame: Game): Promise<boolean> {
    try {
      const decision: Partial<Decision> = {
        game_id: this.gameId,
        year: syncData.year,
        age: syncData.age,
        location: syncData.location || '',
        career: syncData.career || '',
        choice: syncData.decision || '',
        summary: syncData.summary || SyncBlockParser.createDecisionSummary(syncData),
        attributes_before: currentGame.game_state?.attributes || syncData.attributes,
        attributes_after: syncData.attributes,
        personality_after: syncData.personality,
        family_snapshot: syncData.family,
        world_news: syncData.worldNews || '',
        talent_revealed: syncData.talentRevealed || null,
        created_at: new Date().toISOString()
      };

      const { error } = await supabase
        .from('decisions')
        .insert(decision);

      if (error) {
        console.error('保存决策记录失败:', error);
        return false;
      }

      return true;
    } catch (error) {
      console.error('保存决策记录异常:', error);
      return false;
    }
  }

  /**
   * 保存对话记录
   */
  private async saveConversation(rawMessage: string, syncData: SyncData): Promise<boolean> {
    try {
      // 提取纯文本内容
      const textContent = SyncBlockParser.extractTextContent(rawMessage);

      const conversation: Partial<Conversation> = {
        game_id: this.gameId,
        role: 'assistant',
        content: textContent,
        sync_data: syncData,
        created_at: new Date().toISOString()
      };

      const { error } = await supabase
        .from('conversations')
        .insert(conversation);

      if (error) {
        console.error('保存对话记录失败:', error);
        return false;
      }

      return true;
    } catch (error) {
      console.error('保存对话记录异常:', error);
      return false;
    }
  }

  /**
   * 处理天赋揭示
   */
  private async processTalentRevelation(talentName: string): Promise<boolean> {
    try {
      console.log(`天赋揭示: ${talentName}`);

      // 先获取当前游戏的天赋列表
      const { data: gameData, error: fetchError } = await supabase
        .from('game_profiles')
        .select('talents')
        .eq('id', this.gameId)
        .single();

      if (fetchError) {
        console.error('获取游戏天赋失败:', fetchError);
        return false;
      }

      // 解析当前天赋列表
      const currentTalents = gameData?.talents || [];
      if (!Array.isArray(currentTalents)) {
        console.error('天赋数据格式错误:', currentTalents);
        return false;
      }

      // 检查天赋是否已经存在
      const talentExists = currentTalents.some(talent =>
        typeof talent === 'object' && talent !== null && talent.name === talentName
      );

      if (talentExists) {
        console.log(`天赋 "${talentName}" 已经存在`);
        return true;
      }

      // 创建新天赋对象
      const newTalent = {
        name: talentName,
        description: '新揭示的天赋',
        revealed: true,
        revealedAt: new Date().getFullYear(),
      };

      // 安全更新天赋列表（避免SQL注入）
      const updatedTalents = [...currentTalents, newTalent];

      const { error: updateError } = await supabase
        .from('game_profiles')
        .update({ talents: updatedTalents })
        .eq('id', this.gameId);

      if (updateError) {
        console.error('更新天赋记录失败:', updateError);
        return false;
      }

      console.log(`成功添加天赋: ${talentName}`);
      return true;
    } catch (error) {
      console.error('处理天赋揭示异常:', error);
      return false;
    }
  }

  /**
   * 处理游戏完成
   */
  private async processGameCompletion(syncData: SyncData): Promise<boolean> {
    try {
      console.log('游戏完成，保存终局报告');

      if (!syncData.finalReport) {
        return false;
      }

      // 保存终局报告
      const { error } = await supabase
        .from('final_reports')
        .insert({
          game_id: this.gameId,
          grade: syncData.finalReport.grade,
          rating: syncData.finalReport.rating,
          key_moments: syncData.finalReport.keyMoments,
          success_factors: syncData.finalReport.successFactors,
          failure_factors: syncData.finalReport.failureFactors,
          personality_eval: syncData.finalReport.personalityEval,
          advice: syncData.finalReport.advice,
          final_attributes: syncData.finalReport.finalAttributes,
          total_decisions: syncData.finalReport.totalDecisions,
          game_years: syncData.finalReport.gameYears,
          generated_at: syncData.finalReport.generatedAt || new Date().toISOString(),
          created_at: new Date().toISOString()
        });

      if (error) {
        console.error('保存终局报告失败:', error);
        return false;
      }

      // 发送游戏完成通知（这里可以扩展为邮件、推送等）
      await this.sendCompletionNotification(syncData);

      return true;
    } catch (error) {
      console.error('处理游戏完成异常:', error);
      return false;
    }
  }

  /**
   * 发送游戏完成通知
   */
  private async sendCompletionNotification(syncData: SyncData): Promise<void> {
    // 这里可以集成邮件服务、推送服务等
    console.log(`游戏 ${this.gameId} 已完成，终局评分: ${syncData.finalReport?.grade}`);
    
    // 示例：发送Webhook通知
    if (process.env.WEBHOOK_URL) {
      try {
        await fetch(process.env.WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            event: 'game_completed',
            gameId: this.gameId,
            userId: this.userId,
            grade: syncData.finalReport?.grade,
            totalDecisions: syncData.finalReport?.totalDecisions,
            gameYears: syncData.finalReport?.gameYears,
            timestamp: new Date().toISOString()
          })
        });
      } catch (error) {
        console.error('发送Webhook通知失败:', error);
      }
    }
  }

  /**
   * 生成处理摘要
   */
  private generateProcessingSummary(results: SyncBlockProcessorResult, syncData: SyncData): string {
    const parts: string[] = [];

    if (results.gameUpdated) {
      parts.push('游戏状态已更新');
    }

    if (results.decisionSaved) {
      parts.push('决策已记录');
    }

    if (results.conversationSaved) {
      parts.push('对话已保存');
    }

    if (results.talentRevealed) {
      parts.push(`天赋"${syncData.talentRevealed}"已揭示`);
    }

    if (results.gameCompleted) {
      parts.push('游戏已完成');
    }

    // 属性变化摘要
    const attributeSummary = SyncBlockParser.createAttributeChangeSummary(
      syncData.attributes,
      null // 这里可以传入之前的属性进行对比
    );
    if (attributeSummary !== '初始属性设置') {
      parts.push(attributeSummary);
    }

    // 决策摘要
    if (syncData.summary) {
      parts.push(`决策: ${syncData.summary}`);
    }

    return parts.join(' • ');
  }

  /**
   * 批量处理多个SYNC_BLOCK
   */
  async processMultipleSyncBlocks(syncBlocks: SyncData[], rawMessages: string[]): Promise<SyncBlockProcessorResult[]> {
    const results: SyncBlockProcessorResult[] = [];

    for (let i = 0; i < syncBlocks.length; i++) {
      const result = await this.processSyncBlock(syncBlocks[i], rawMessages[i] || '');
      results.push(result);
    }

    return results;
  }

  /**
   * 获取处理统计信息
   */
  async getProcessingStats(): Promise<{
    totalProcessed: number;
    successful: number;
    failed: number;
    lastProcessed: string | null;
  }> {
    try {
      // 查询决策记录数量
      const { data: decisions, error: decisionsError } = await supabase
        .from('decisions')
        .select('created_at')
        .eq('game_id', this.gameId)
        .order('created_at', { ascending: false });

      if (decisionsError) {
        console.error('获取决策统计失败:', decisionsError);
        return {
          totalProcessed: 0,
          successful: 0,
          failed: 0,
          lastProcessed: null
        };
      }

      // 查询对话记录数量
      const { data: conversations, error: conversationsError } = await supabase
        .from('conversations')
        .select('created_at')
        .eq('game_id', this.gameId)
        .order('created_at', { ascending: false });

      if (conversationsError) {
        console.error('获取对话统计失败:', conversationsError);
        return {
          totalProcessed: 0,
          successful: 0,
          failed: 0,
          lastProcessed: null
        };
      }

      const totalProcessed = Math.max(decisions?.length || 0, conversations?.length || 0);
      const lastProcessed = decisions?.[0]?.created_at || conversations?.[0]?.created_at || null;

      return {
        totalProcessed,
        successful: totalProcessed, // 假设都成功，实际可能需要更复杂的统计
        failed: 0,
        lastProcessed
      };

    } catch (error) {
      console.error('获取处理统计异常:', error);
      return {
        totalProcessed: 0,
        successful: 0,
        failed: 0,
        lastProcessed: null
      };
    }
  }

  /**
   * 回滚最后一次SYNC_BLOCK处理
   */
  async rollbackLastSyncBlock(): Promise<boolean> {
    try {
      console.log('开始回滚最后一次SYNC_BLOCK处理');

      // 获取最后一次决策
      const { data: lastDecision, error: decisionError } = await supabase
        .from('decisions')
        .select('*')
        .eq('game_id', this.gameId)
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

      if (decisionError && decisionError.code !== 'PGRST116') { // PGRST116表示没有找到记录
        console.error('获取最后一次决策失败:', decisionError);
        return false;
      }

      // 获取最后一次对话
      const { data: lastConversation, error: conversationError } = await supabase
        .from('conversations')
        .select('*')
        .eq('game_id', this.gameId)
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

      if (conversationError && conversationError.code !== 'PGRST116') {
        console.error('获取最后一次对话失败:', conversationError);
        return false;
      }

      // 删除最后一次决策和对话
      const promises = [];

      if (lastDecision) {
        promises.push(
          supabase.from('decisions').delete().eq('id', lastDecision.id)
        );
      }

      if (lastConversation) {
        promises.push(
          supabase.from('conversations').delete().eq('id', lastConversation.id)
        );
      }

      await Promise.all(promises);

      // 回滚游戏状态（需要更复杂的逻辑）
      console.warn('游戏状态回滚功能需要更复杂的实现');

      return true;

    } catch (error) {
      console.error('回滚SYNC_BLOCK处理失败:', error);
      return false;
    }
  }

  /**
   * 使用事务处理SYNC_BLOCK数据（推荐）
   */
  async processSyncBlockWithTransaction(
    syncData: SyncData,
    rawMessage: string
  ): Promise<SyncBlockProcessorResult> {
    try {
      console.log('开始事务处理SYNC_BLOCK:', syncData.gameId);

      // 验证游戏所有权
      const gameValid = await this.validateGameOwnership();
      if (!gameValid) {
        return {
          success: false,
          error: '游戏不存在或无权访问'
        };
      }

      // 获取当前游戏状态以构建游戏状态更新
      const currentGame = await this.getCurrentGameState();
      if (!currentGame) {
        return {
          success: false,
          error: '无法获取当前游戏状态'
        };
      }

      // 构建游戏状态更新
      const attributeTrends = SyncBlockParser.getAttributeTrend(
        syncData.attributes,
        currentGame.game_state?.attributes || null
      );

      const currentRound = currentGame.game_state?.current_round || 1;
      const newRound = currentRound + 1;

      const gameStateUpdate = {
        current_age: syncData.age,
        current_year: syncData.year,
        current_era: this.determineEra(syncData.year),
        current_round: newRound,
        current_scene: syncData.location || currentGame.game_state?.current_scene || '',
        current_location: syncData.location || '',
        target_age: 100,
        game_difficulty: currentGame.difficulty || 'normal',
        attributes: syncData.attributes,
        attributes_trends: attributeTrends,
        personality: syncData.personality,
        career: syncData.career || '',
        achievements: currentGame.game_state?.achievements || 0,
        major_decisions: (currentGame.game_state?.major_decisions || 0) + 1,
        events_experienced: (currentGame.game_state?.events_experienced || 0) + 1,
        chat_history: [
          ...(currentGame.game_state?.chat_history || []),
          {
            role: 'assistant',
            content: SyncBlockParser.extractTextContent(JSON.stringify(syncData)),
            timestamp: new Date().toISOString(),
            sync_blocks: syncData
          }
        ],
        talent_revealed: syncData.talentRevealed || null,
        talent_revealed_at: syncData.talentRevealed ? syncData.year : null,
        status: syncData.finalReport ? 'completed' : 'active'
      };

      // 构建决策数据
      const decisionData = {
        year: syncData.year,
        age: syncData.age,
        location: syncData.location || '',
        career: syncData.career || '',
        choice: syncData.decision || '',
        summary: syncData.summary || SyncBlockParser.createDecisionSummary(syncData),
        attributes_before: currentGame.game_state?.attributes || syncData.attributes,
        attributes_after: syncData.attributes,
        personality_after: syncData.personality,
        family_snapshot: syncData.family,
        world_news: syncData.worldNews || '',
        talent_revealed: syncData.talentRevealed || null
      };

      // 构建对话数据
      const conversationData = {
        role: 'assistant',
        content: SyncBlockParser.extractTextContent(rawMessage),
        sync_data: syncData
      };

      // 调用事务函数
      const { data: rpcResult, error } = await supabase.rpc('process_game_sync', {
        p_game_id: this.gameId,
        p_user_id: this.userId,
        p_game_state: gameStateUpdate,
        p_decision_data: decisionData,
        p_conversation_data: conversationData,
        p_final_report: syncData.finalReport || null
      });

      if (error) {
        console.error('事务处理失败:', error);
        return {
          success: false,
          error: `事务处理失败: ${error.message}`
        };
      }

      // 解析RPC结果
      const result = rpcResult as any;
      if (!result.success) {
        console.error('事务函数返回失败:', result.error);
        return {
          success: false,
          error: result.error || '事务处理失败'
        };
      }

      // 构建处理结果
      const processorResult: SyncBlockProcessorResult = {
        success: true,
        gameUpdated: result.game_updated || true,
        decisionSaved: result.decision_saved || true,
        conversationSaved: result.conversation_saved || true,
        gameCompleted: result.game_completed || false,
        talentRevealed: !!syncData.talentRevealed,
        summary: this.generateProcessingSummary({
          success: true,
          gameUpdated: true,
          decisionSaved: true,
          conversationSaved: true,
          talentRevealed: !!syncData.talentRevealed,
          gameCompleted: !!syncData.finalReport
        }, syncData)
      };

      console.log('事务处理成功:', processorResult.summary);
      return processorResult;

    } catch (error) {
      console.error('事务处理异常:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : '未知错误'
      };
    }
  }
}

export default SyncBlockProcessor;