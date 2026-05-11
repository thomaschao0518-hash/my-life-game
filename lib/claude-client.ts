import Anthropic from '@anthropic-ai/sdk';
import { MYLIFE_SYSTEM_PROMPT, generateTalents, calculateInitialAttributes, calculateInitialPersonality } from '../ai-system-prompt';
import type { PlayerProfile, Decision, Conversation, SyncData, ChatRequest, ChatResponse } from '../types';
import SyncBlockParser from './sync-block-parser';
import SyncBlockProcessor from './sync-block-processor';
import { GameDB } from '../supabase-client';

const DEFAULT_MODEL = 'claude-sonnet-4-6';

function getModel(): string {
  return process.env.ANTHROPIC_MODEL || DEFAULT_MODEL;
}

export class ClaudeClient {
  private anthropic: Anthropic;
  private model: string;

  constructor(apiKey: string) {
    this.anthropic = new Anthropic({
      apiKey,
    });
    this.model = getModel();
  }
  
  /**
   * 创建新游戏对话
   */
  async createNewGame(profile: PlayerProfile, gameId: string, userId: string): Promise<ChatResponse> {
    try {
      // 生成初始游戏状态
      const talents = generateTalents(profile.dna);
      const attributes = calculateInitialAttributes(profile.dna);
      const personality = calculateInitialPersonality(profile.dna);
      
      // 构建系统Prompt
      const systemPrompt = this.buildSystemPrompt(profile, talents, gameId);
      
      // 构建初始消息
      const userMessage = this.buildInitialMessage(profile);
      
      // 调用Claude API
      const response = await this.anthropic.messages.create({
        model: this.model,
        max_tokens: 2000,
        system: systemPrompt,
        messages: [
          { role: 'user', content: userMessage }
        ],
      });
      
      const content = response.content[0].text;
      console.log('Claude API响应:', content);
      
      // 提取SYNC_BLOCK数据
      let syncData = SyncBlockParser.extractSyncBlock(content);
      
      // 如果未找到SYNC_BLOCK，使用初始数据
      if (!syncData) {
        console.warn('未找到SYNC_BLOCK，使用初始数据');
        syncData = this.createInitialSyncData(profile, talents, attributes, personality, gameId);
      } else {
        console.log('成功提取SYNC_BLOCK数据:', syncData);
        
        // 处理SYNC_BLOCK数据
        const processor = new SyncBlockProcessor(gameId, userId);
        const processResult = await processor.processSyncBlock(syncData, content);
        
        if (!processResult.success) {
          console.error('SYNC_BLOCK处理失败:', processResult.error);
        } else {
          console.log('SYNC_BLOCK处理成功:', processResult.summary);
        }
      }
      
      return {
        content,
        syncData,
      };
    } catch (error) {
      console.error('创建新游戏失败:', error);
      throw error;
    }
  }
  
  /**
   * 继续游戏对话
   */
  async continueGame(gameId: string, userId: string, message: string, choice?: string): Promise<ChatResponse> {
    try {
      // 获取游戏状态和对话历史
      const gameState = await this.getGameState(gameId, userId);
      if (!gameState) {
        throw new Error('游戏状态获取失败');
      }
      
      // 构建对话历史
      const conversationHistory = this.buildConversationHistory(gameState.chat_history);
      
      // 构建用户消息
      const userMessage = choice 
        ? `${message} [选择: ${choice}]`
        : message;
      
      // 调用Claude API
      const response = await this.anthropic.messages.create({
        model: this.model,
        max_tokens: 2000,
        system: MYLIFE_SYSTEM_PROMPT.replace('{{gameId}}', gameId),
        messages: conversationHistory.concat([
          { role: 'user', content: userMessage }
        ]),
      });
      
      const content = response.content[0].text;
      console.log('Claude API响应:', content);
      
      // 提取SYNC_BLOCK数据
      const syncData = SyncBlockParser.extractSyncBlock(content);
      
      if (!syncData) {
        console.error('未找到SYNC_BLOCK，无法继续游戏');
        throw new Error('AI响应缺少必要的SYNC_BLOCK数据');
      }
      
      console.log('成功提取SYNC_BLOCK数据:', syncData);
      
      // 处理SYNC_BLOCK数据
      const processor = new SyncBlockProcessor(gameId, userId);
      const processResult = await processor.processSyncBlock(syncData, content);
      
      if (!processResult.success) {
        console.error('SYNC_BLOCK处理失败:', processResult.error);
        throw new Error(`SYNC_BLOCK处理失败: ${processResult.error}`);
      }
      
      console.log('SYNC_BLOCK处理成功:', processResult.summary);
      
      return {
        content: SyncBlockParser.extractTextContent(content),
        syncData,
      };
    } catch (error) {
      console.error('继续游戏失败:', error);
      throw error;
    }
  }
  
  /**
   * 构建系统Prompt
   */
  private buildSystemPrompt(profile: PlayerProfile, talents: any[], gameId: string): string {
    const talentDescriptions = talents.map(t => t.description).join('\n');
    
    return MYLIFE_SYSTEM_PROMPT
      .replace('{{playerName}}', profile.playerName)
      .replace('{{birthYear}}', profile.birthYear.toString())
      .replace('{{interests}}', profile.dna.interests.join(', '))
      .replace('{{cognitiveStyle}}', profile.dna.cognitiveStyle)
      .replace('{{academics}}', JSON.stringify(profile.dna.academics))
      .replace('{{familyResources}}', JSON.stringify(profile.dna.familyResources))
      .replace('{{gaokaoScore}}', profile.dna.gaokaoScore.toString())
      .replace('{{gaokaoTotal}}', profile.dna.gaokaoTotal.toString())
      .replace('{{lifeGoal}}', profile.dna.lifeGoal)
      .replace('{{talents}}', talentDescriptions)
      .replace('{{gameId}}', gameId);
  }
  
  /**
   * 构建初始消息
   */
  private buildInitialMessage(profile: PlayerProfile): string {
    const birthYear = profile.birthYear;
    const currentYear = birthYear + 18; // 从18岁高考开始
    
    return `开始${profile.playerName}的人生模拟游戏。
出生年份：${birthYear}年
当前年份：${currentYear}年（18岁，高考季）

请开始游戏叙事，描述当前的时代背景、家庭环境和面临的高考选择。`;
  }
  
  /**
   * 创建初始SYNC_BLOCK数据
   */
  private createInitialSyncData(
    profile: PlayerProfile, 
    talents: any[], 
    attributes: any, 
    personality: any,
    gameId: string
  ): SyncData {
    const birthYear = profile.birthYear;
    const currentYear = birthYear + 18; // 从18岁高考开始
    
    return {
      gameId,
      year: currentYear,
      age: 18,
      location: '家乡',
      decision: '高考选择',
      summary: '人生起点，面临高考这一重要转折点',
      career: '高中生',
      worldNews: `${currentYear}年，全国高考正在进行，改革开放初见成效`,
      talentRevealed: null,
      attributes: {
        energy: attributes.energy || 80,
        wealth: attributes.wealth || 30,
        health: attributes.health || 90,
        skill: attributes.skill || 20,
        reputation: attributes.reputation || 10,
        happiness: attributes.happiness || 70,
      },
      personality: {
        risk: personality.risk || 50,
        discipline: personality.discipline || 60,
        vision: personality.vision || 40,
        emotion: personality.emotion || 50,
      },
      family: {
        marriage: 'single',
        spouse: '',
        children: '',
      },
    };
  }
  
  /**
   * 获取游戏状态（含对话历史）
   */
  private async getGameState(gameId: string, _userId: string): Promise<any> {
    const [game, conversations] = await Promise.all([
      GameDB.getGame(gameId),
      GameDB.getConversations(gameId, 20),
    ]);

    if (!game) return null;

    return {
      chat_history: conversations ?? [],
      current_age: game.current_age ?? 18,
      current_year: game.current_year ?? (game.birth_year + 18),
    };
  }
  
  /**
   * 构建对话历史
   */
  private buildConversationHistory(chatHistory: any[]): any[] {
    return chatHistory.map(msg => ({
      role: msg.role,
      content: msg.content,
    }));
  }
  

  /**
   * 流式发送聊天消息 — 返回一个 AsyncIterable，逐 token 产出。
   * 适用于 Next.js streaming response (ReadableStream / SSE)。
   *
   * 用法：
   *   const stream = claudeClient.streamChat(gameId, userId, message);
   *   for await (const chunk of stream) { ... }
   */
  async *streamChat(
    gameId: string,
    userId: string,
    message: string,
    choice?: string
  ): AsyncGenerator<{ type: 'token' | 'sync' | 'done' | 'error'; text?: string; syncData?: any; error?: string }> {
    try {
      const gameState = await this.getGameState(gameId, userId);
      if (!gameState) {
        yield { type: 'error', error: '游戏状态获取失败' };
        return;
      }

      const conversationHistory = this.buildConversationHistory(gameState.chat_history);
      const userMessage = choice
        ? `${message} [选择: ${choice}]`
        : message;

      const stream = this.anthropic.messages.stream({
        model: this.model,
        max_tokens: 2000,
        system: MYLIFE_SYSTEM_PROMPT.replace('{{gameId}}', gameId),
        messages: conversationHistory.concat([
          { role: 'user', content: userMessage }
        ]),
      });

      let fullText = '';

      for await (const event of stream) {
        if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
          fullText += event.delta.text;
          yield { type: 'token', text: event.delta.text };
        }
      }

      // After the full stream, parse SYNC_BLOCK
      const syncData = SyncBlockParser.extractSyncBlock(fullText);
      if (syncData) {
        const processor = new SyncBlockProcessor(gameId, userId);
        await processor.processSyncBlock(syncData, fullText);
        yield { type: 'sync', syncData };
      }

      yield { type: 'done' };
    } catch (error) {
      console.error('流式聊天失败:', error);
      yield { type: 'error', error: error instanceof Error ? error.message : '流式传输失败' };
    }
  }
}

// 单例实例
let claudeClientInstance: ClaudeClient | null = null;

export function getClaudeClient(): ClaudeClient {
  if (!claudeClientInstance) {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      throw new Error('ANTHROPIC_API_KEY环境变量未设置');
    }
    claudeClientInstance = new ClaudeClient(apiKey);
  }
  return claudeClientInstance;
}