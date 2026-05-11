import { SyncData, AttributeSet, PersonalitySet, FamilyState, FinalReport } from '@/types';

/**
 * SYNC_BLOCK 解析器 - 负责从AI响应中提取结构化游戏状态数据
 * 
 * 遵循PRD 3.4章节的JSON Schema规范
 * 每轮AI响应必须包含SYNC_BLOCK，格式：
 * ---SYNC_BLOCK_START---
 * { ...JSON数据... }
 * ---SYNC_BLOCK_END---
 */

export class SyncBlockParser {
  /**
   * 从文本中提取SYNC_BLOCK数据
   */
  static extractSyncBlock(text: string): SyncData | null {
    try {
      // 正则匹配SYNC_BLOCK标记
      const syncBlockRegex = /---SYNC_BLOCK_START---([\s\S]*?)---SYNC_BLOCK_END---/;
      const match = text.match(syncBlockRegex);
      
      if (!match) {
        console.warn('未找到SYNC_BLOCK标记，尝试查找JSON对象');
        // 尝试直接查找JSON对象
        const jsonRegex = /\{[\s\S]*"gameId"[\s\S]*\}/;
        const jsonMatch = text.match(jsonRegex);
        
        if (!jsonMatch) {
          console.error('未找到有效的JSON数据');
          return null;
        }
        
        return this.parseAndValidateSyncData(jsonMatch[0]);
      }
      
      const jsonStr = match[1].trim();
      return this.parseAndValidateSyncData(jsonStr);
    } catch (error) {
      console.error('SYNC_BLOCK解析失败:', error);
      return null;
    }
  }

  /**
   * 解析并验证SYNC_BLOCK数据
   */
  private static parseAndValidateSyncData(jsonStr: string): SyncData | null {
    try {
      const data = JSON.parse(jsonStr);
      
      // 基础验证
      if (!this.isValidSyncData(data)) {
        console.error('SYNC_BLOCK数据验证失败');
        return null;
      }
      
      // 规范化数据
      return this.normalizeSyncData(data);
    } catch (error) {
      console.error('JSON解析失败:', error);
      console.error('原始内容:', jsonStr);
      return null;
    }
  }

  /**
   * 验证SYNC_BLOCK数据格式
   */
  private static isValidSyncData(data: any): boolean {
    // 必需字段检查
    const requiredFields = ['gameId', 'year', 'age', 'attributes', 'personality', 'family'];
    for (const field of requiredFields) {
      if (data[field] === undefined || data[field] === null) {
        console.error(`缺少必需字段: ${field}`);
        return false;
      }
    }

    // 类型检查
    if (typeof data.gameId !== 'string' || data.gameId.trim() === '') {
      console.error('gameId必须是非空字符串');
      return false;
    }

    if (typeof data.year !== 'number' || data.year < 1950 || data.year > 2100) {
      console.error(`year必须为1950-2100之间的整数，当前值: ${data.year}`);
      return false;
    }

    if (typeof data.age !== 'number' || data.age < 0 || data.age > 120) {
      console.error(`age必须为0-120之间的整数，当前值: ${data.age}`);
      return false;
    }

    // 属性验证
    if (!this.isValidAttributeSet(data.attributes)) {
      console.error('attributes格式无效');
      return false;
    }

    // 人格验证
    if (!this.isValidPersonalitySet(data.personality)) {
      console.error('personality格式无效');
      return false;
    }

    // 家庭验证
    if (!this.isValidFamilyState(data.family)) {
      console.error('family格式无效');
      return false;
    }

    // 可选字段验证
    if (data.talentRevealed !== undefined && data.talentRevealed !== null) {
      if (typeof data.talentRevealed !== 'string') {
        console.error('talentRevealed必须是字符串或null');
        return false;
      }
    }

    // 终局报告验证
    if (data.finalReport !== undefined && data.finalReport !== null) {
      if (!this.isValidFinalReport(data.finalReport)) {
        console.error('finalReport格式无效');
        return false;
      }
    }

    return true;
  }

  /**
   * 验证属性集
   */
  private static isValidAttributeSet(attributes: any): attributes is AttributeSet {
    const requiredAttributes = ['energy', 'wealth', 'health', 'skill', 'reputation', 'happiness'];

    for (const attr of requiredAttributes) {
      if (attributes[attr] === undefined || attributes[attr] === null) {
        console.error(`缺少属性: ${attr}`);
        return false;
      }

      const value = attributes[attr];
      if (typeof value !== 'number') {
        console.error(`${attr}必须为数字类型，当前值: ${value}`);
        return false;
      }
      // 范围检查在规范化阶段处理
    }

    return true;
  }

  /**
   * 验证人格集
   */
  private static isValidPersonalitySet(personality: any): personality is PersonalitySet {
    const requiredTraits = ['risk', 'discipline', 'vision', 'emotion'];

    for (const trait of requiredTraits) {
      if (personality[trait] === undefined || personality[trait] === null) {
        console.error(`缺少人格特质: ${trait}`);
        return false;
      }

      const value = personality[trait];
      if (typeof value !== 'number') {
        console.error(`${trait}必须为数字类型，当前值: ${value}`);
        return false;
      }
      // 范围检查在规范化阶段处理
    }

    return true;
  }

  /**
   * 验证家庭状态
   */
  private static isValidFamilyState(family: any): family is FamilyState {
    if (family.marriage === undefined || family.marriage === null) {
      console.error('缺少marriage字段');
      return false;
    }
    
    if (typeof family.marriage !== 'string') {
      console.error('marriage必须是字符串');
      return false;
    }
    
    // spouse可以为空字符串
    if (family.spouse !== undefined && family.spouse !== null && typeof family.spouse !== 'string') {
      console.error('spouse必须是字符串或null');
      return false;
    }
    
    // children可以为空字符串
    if (family.children !== undefined && family.children !== null && typeof family.children !== 'string') {
      console.error('children必须是字符串或null');
      return false;
    }
    
    return true;
  }

  /**
   * 验证终局报告
   */
  private static isValidFinalReport(report: any): report is FinalReport {
    if (!report.grade || !report.rating) {
      console.error('终局报告缺少必需字段');
      return false;
    }
    
    const validGrades = ['S', 'A+', 'A', 'A-', 'B+', 'B', 'B-', 'C'];
    if (!validGrades.includes(report.grade)) {
      console.error(`无效的等级: ${report.grade}`);
      return false;
    }
    
    if (typeof report.rating !== 'string' || report.rating.length < 100 || report.rating.length > 200) {
      console.error('终局评价应为100-200字');
      return false;
    }
    
    if (!Array.isArray(report.keyMoments)) {
      console.error('keyMoments必须是数组');
      return false;
    }
    
    if (!Array.isArray(report.successFactors)) {
      console.error('successFactors必须是数组');
      return false;
    }
    
    if (!Array.isArray(report.failureFactors)) {
      console.error('failureFactors必须是数组');
      return false;
    }
    
    if (typeof report.personalityEval !== 'string') {
      console.error('personalityEval必须是字符串');
      return false;
    }
    
    if (!Array.isArray(report.advice) || report.advice.length < 3 || report.advice.length > 5) {
      console.error('advice必须是包含3-5条建议的数组');
      return false;
    }
    
    if (!this.isValidAttributeSet(report.finalAttributes)) {
      console.error('finalAttributes格式无效');
      return false;
    }
    
    if (typeof report.totalDecisions !== 'number' || report.totalDecisions < 0) {
      console.error('totalDecisions必须是正整数');
      return false;
    }
    
    if (typeof report.gameYears !== 'number' || report.gameYears < 0) {
      console.error('gameYears必须是正整数');
      return false;
    }
    
    return true;
  }

  /**
   * 规范化SYNC_BLOCK数据
   */
  private static normalizeSyncData(data: any): SyncData {
    // 确保属性值在0-100范围内
    const normalizedAttributes = {
      energy: this.clampValue(data.attributes.energy, 0, 100),
      wealth: this.clampValue(data.attributes.wealth, 0, 100),
      health: this.clampValue(data.attributes.health, 0, 100),
      skill: this.clampValue(data.attributes.skill, 0, 100),
      reputation: this.clampValue(data.attributes.reputation, 0, 100),
      happiness: this.clampValue(data.attributes.happiness, 0, 100),
    };

    // 确保人格特质值在0-100范围内
    const normalizedPersonality = {
      risk: this.clampValue(data.personality.risk, 0, 100),
      discipline: this.clampValue(data.personality.discipline, 0, 100),
      vision: this.clampValue(data.personality.vision, 0, 100),
      emotion: this.clampValue(data.personality.emotion, 0, 100),
    };

    // 规范化家庭状态
    const normalizedFamily: FamilyState = {
      marriage: data.family.marriage || 'single',
      spouse: data.family.spouse || '',
      children: data.family.children || '',
    };

    // 构建完整的SYNC_BLOCK数据
    const syncData: SyncData = {
      gameId: data.gameId,
      year: Math.max(1950, Math.min(2100, data.year)),
      age: Math.max(0, Math.min(120, data.age)),
      location: data.location || '',
      decision: data.decision || '',
      summary: data.summary || '',
      career: data.career || '',
      worldNews: data.worldNews || '',
      talentRevealed: data.talentRevealed || null,
      attributes: normalizedAttributes,
      personality: normalizedPersonality,
      family: normalizedFamily,
    };

    // 如果有终局报告，添加到同步数据
    if (data.finalReport) {
      syncData.finalReport = data.finalReport;
    }

    return syncData;
  }

  /**
   * 将数值限制在指定范围内
   */
  private static clampValue(value: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, value));
  }

  /**
   * 从AI响应中提取纯文本内容（移除SYNC_BLOCK）
   */
  static extractTextContent(text: string): string {
    // 移除SYNC_BLOCK标记及其内容
    const withoutSyncBlock = text.replace(/---SYNC_BLOCK_START---[\s\S]*?---SYNC_BLOCK_END---/g, '');
    
    // 清理多余的空行
    return withoutSyncBlock
      .replace(/\n\s*\n\s*\n/g, '\n\n') // 多个空行合并为一个
      .trim();
  }

  /**
   * 检查AI响应是否包含SYNC_BLOCK
   */
  static hasSyncBlock(text: string): boolean {
    return /---SYNC_BLOCK_START---[\s\S]*?---SYNC_BLOCK_END---/.test(text);
  }

  /**
   * 为决策日志创建摘要
   */
  static createDecisionSummary(syncData: SyncData): string {
    const summaryParts = [];
    
    if (syncData.summary) {
      summaryParts.push(syncData.summary);
    }
    
    if (syncData.location) {
      summaryParts.push(`📍 ${syncData.location}`);
    }
    
    if (syncData.career) {
      summaryParts.push(`💼 ${syncData.career}`);
    }
    
    if (syncData.talentRevealed) {
      summaryParts.push(`✨ 天赋揭示: ${syncData.talentRevealed}`);
    }
    
    return summaryParts.join(' • ');
  }

  /**
   * 验证并修复属性数值
   */
  static validateAndRepairAttributes(attributes: Partial<AttributeSet>): AttributeSet {
    const defaultAttributes: AttributeSet = {
      energy: 50,
      wealth: 50,
      health: 50,
      skill: 50,
      reputation: 50,
      happiness: 50,
    };

    const result = { ...defaultAttributes };
    
    for (const [key, value] of Object.entries(attributes)) {
      if (value !== undefined && value !== null) {
        const numValue = typeof value === 'number' ? value : parseInt(value.toString());
        if (!isNaN(numValue)) {
          result[key as keyof AttributeSet] = this.clampValue(numValue, 0, 100);
        }
      }
    }

    return result;
  }

  /**
   * 生成SYNC_BLOCK标记字符串
   */
  static generateSyncBlock(syncData: SyncData): string {
    const syncBlockContent = JSON.stringify(syncData, null, 2);
    return `---SYNC_BLOCK_START---\n${syncBlockContent}\n---SYNC_BLOCK_END---`;
  }

  /**
   * 获取属性变化趋势
   */
  static getAttributeTrend(current: AttributeSet, previous: AttributeSet | null): Record<string, 'up' | 'down' | 'stable'> {
    if (!previous) {
      return Object.keys(current).reduce((acc, key) => {
        acc[key] = 'stable';
        return acc;
      }, {} as Record<string, 'up' | 'down' | 'stable'>);
    }

    const trend: Record<string, 'up' | 'down' | 'stable'> = {};
    
    for (const key in current) {
      const currentValue = current[key as keyof AttributeSet];
      const previousValue = previous[key as keyof AttributeSet];
      
      if (Math.abs(currentValue - previousValue) < 1) {
        trend[key] = 'stable';
      } else if (currentValue > previousValue) {
        trend[key] = 'up';
      } else {
        trend[key] = 'down';
      }
    }

    return trend;
  }

  /**
   * 计算属性总分（用于终局评分）
   */
  static calculateAttributeScore(attributes: AttributeSet): number {
    const values = Object.values(attributes);
    const sum = values.reduce((total, value) => total + value, 0);
    return Math.round(sum / values.length * 100) / 100;
  }

  /**
   * 创建属性变化摘要
   */
  static createAttributeChangeSummary(current: AttributeSet, previous: AttributeSet | null): string {
    if (!previous) return '初始属性设置';

    const changes: string[] = [];
    
    for (const key in current) {
      const currentValue = current[key as keyof AttributeSet];
      const previousValue = previous[key as keyof AttributeSet];
      const diff = currentValue - previousValue;
      
      if (Math.abs(diff) >= 5) { // 只显示变化大于5的属性
        const trend = diff > 0 ? '↑' : '↓';
        const attrNames: Record<string, string> = {
          energy: '精力',
          wealth: '财富',
          health: '健康',
          skill: '技能',
          reputation: '声望',
          happiness: '幸福'
        };
        
        changes.push(`${attrNames[key]} ${trend}${Math.abs(diff)}`);
      }
    }

    return changes.length > 0 ? changes.join('，') : '属性基本保持稳定';
  }
}

export default SyncBlockParser;