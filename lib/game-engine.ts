// My Life v4.3 - 游戏引擎
// 基于PRD文档第四章的游戏规则

import type { 
  PlayerProfile, 
  Decision, 
  AttributeSet, 
  PersonalitySet,
  SyncData
} from '../types';

export class GameEngine {
  /**
   * 应用决策影响
   */
  static applyDecisionEffects(
    currentState: PlayerProfile,
    decision: string,
    syncData: SyncData
  ): PlayerProfile {
    const updatedProfile = { ...currentState };
    
    // 更新基础状态
    updatedProfile.currentYear = syncData.year;
    updatedProfile.currentAge = syncData.age;
    updatedProfile.location = syncData.location;
    updatedProfile.career = syncData.career;
    
    // 更新属性
    updatedProfile.attributes = syncData.attributes;
    
    // 更新人格
    updatedProfile.personality = syncData.personality;
    
    // 更新家庭状态
    updatedProfile.family = this.parseFamilyState(syncData.family);
    
    // 检查终局条件
    if (this.checkGameEndConditions(updatedProfile)) {
      updatedProfile.status = 'completed';
    }
    
    return updatedProfile;
  }
  
  /**
   * 解析家庭状态
   */
  static parseFamilyState(familyState: any) {
    if (typeof familyState === 'string') {
      // 解析字符串格式的家庭状态
      const [marriage, spouse, children] = familyState.split('|');
      return {
        marriage: marriage || 'single',
        spouse: spouse ? { name: spouse, profession: '', city: '', description: '' } : null,
        children: children ? children.split(',').map((child: string) => ({
          birthYear: 0,
          gender: 'male' as const,
          notes: child
        })) : []
      };
    }
    
    return familyState;
  }
  
  /**
   * 检查终局条件
   */
  static checkGameEndConditions(profile: PlayerProfile): boolean {
    // 条件1: 年龄 >= 65岁
    if (profile.currentAge >= 65) {
      return true;
    }
    
    // 条件2: 健康 <= 10
    if (profile.attributes.health <= 10) {
      return true;
    }
    
    // 条件3: 玩家主动结束（在状态中标记）
    if (profile.status === 'completed') {
      return true;
    }
    
    return false;
  }
  
  /**
   * 计算时间推进跨度
   */
  static calculateTimeSpan(age: number): number {
    if (age >= 18 && age < 22) return 1; // 大学每年
    if (age >= 22 && age < 30) return 2; // 职场早期每2年
    if (age >= 30 && age < 45) return 3; // 职场中期每3年
    if (age >= 45 && age < 55) return 4; // 中年每4年
    if (age >= 55) return 5; // 晚年每5年
    return 1;
  }
  
  /**
   * 根据年龄阶段生成决策选项类型
   */
  static getDecisionTypesByAge(age: number): string[] {
    const types = ['学业', '职业', '人际关系'];
    
    if (age >= 18 && age < 22) {
      return ['学业', '社团', '恋爱', '兼职'];
    }
    
    if (age >= 22 && age < 30) {
      return ['职业发展', '婚恋', '学习提升', '生活品质'];
    }
    
    if (age >= 30 && age < 45) {
      return ['职业晋升', '家庭责任', '房产投资', '健康管理'];
    }
    
    if (age >= 45 && age < 55) {
      return ['职业转型', '子女教育', '资产配置', '退休规划'];
    }
    
    if (age >= 55) {
      return ['退休生活', '健康维护', '家庭关系', '人生总结'];
    }
    
    return types;
  }
  
  /**
   * 生成世界快讯（根据历史年份）
   */
  static generateWorldNews(year: number): string {
    const newsMap: Record<number, string> = {
      1978: '中国改革开放开始，经济体制转型',
      1989: '东欧剧变，国际格局变化',
      1992: '邓小平南巡讲话，市场经济加速',
      1997: '亚洲金融危机，经济波动',
      1998: '国企改革深化，下岗潮出现',
      2001: '中国加入WTO，全球化机遇',
      2003: '非典疫情，公共卫生重视',
      2008: '全球金融危机，经济衰退',
      2012: '移动互联网兴起，生活方式变革',
      2015: '股市大幅波动，投资环境变化',
      2018: '中美贸易摩擦，国际贸易调整',
      2020: '新冠疫情爆发，全球影响',
      2023: '人工智能突破，职业结构变化',
      2025: '碳中和目标推进，产业转型加速',
    };
    
    return newsMap[year] || `${year}年：时代继续前进，机遇与挑战并存`;
  }
  
  /**
   * 计算职业发展路径
   */
  static calculateCareerPath(
    currentCareer: string,
    age: number,
    skill: number,
    reputation: number
  ): string {
    const careerLevels: Record<string, string[]> = {
      '学生': ['实习生', '初级员工', '专员'],
      '实习生': ['初级员工', '专员', '高级专员'],
      '初级员工': ['专员', '高级专员', '主管'],
      '专员': ['高级专员', '主管', '经理'],
      '高级专员': ['主管', '经理', '高级经理'],
      '主管': ['经理', '高级经理', '总监'],
      '经理': ['高级经理', '总监', '副总裁'],
      '高级经理': ['总监', '副总裁', '高级副总裁'],
      '总监': ['副总裁', '高级副总裁', '总裁'],
      '副总裁': ['高级副总裁', '总裁', '董事长'],
    };
    
    // 根据年龄和技能确定晋升可能性
    const promotionScore = (skill + reputation) / 2;
    
    if (currentCareer in careerLevels) {
      const possiblePromotions = careerLevels[currentCareer];
      
      if (promotionScore >= 90) {
        return possiblePromotions[2]; // 快速晋升
      } else if (promotionScore >= 75) {
        return possiblePromotions[1]; // 正常晋升
      } else if (promotionScore >= 60 && age >= 30) {
        return possiblePromotions[0]; // 缓慢晋升
      }
    }
    
    return currentCareer; // 保持现状
  }
  
  /**
   * 计算健康衰减
   */
  static calculateHealthDecay(age: number, currentHealth: number, lifestyleFactors: number[]): number {
    let decay = 0;
    
    // 基础衰减
    if (age < 30) {
      decay = 0;
    } else if (age < 40) {
      decay = 1;
    } else if (age < 50) {
      decay = 2;
    } else if (age < 60) {
      decay = 3;
    } else {
      decay = 4;
    }
    
    // 生活方式调整
    const lifestyleAdjustment = lifestyleFactors.reduce((sum, factor) => sum + factor, 0);
    decay += lifestyleAdjustment;
    
    // 确保不会过度衰减
    return Math.max(0, Math.min(decay, 5));
  }
  
  /**
   * 计算财富增长
   */
  static calculateWealthGrowth(
    age: number,
    currentWealth: number,
    career: string,
    skill: number,
    luckFactor: number
  ): number {
    let growth = 0;
    
    // 基础增长（根据年龄）
    if (age < 25) {
      growth = 5;
    } else if (age < 35) {
      growth = 8;
    } else if (age < 45) {
      growth = 12;
    } else if (age < 55) {
      growth = 10;
    } else {
      growth = 5;
    }
    
    // 职业加成
    const careerMultipliers: Record<string, number> = {
      '实习生': 0.5,
      '初级员工': 0.8,
      '专员': 1.0,
      '高级专员': 1.2,
      '主管': 1.5,
      '经理': 2.0,
      '高级经理': 2.5,
      '总监': 3.0,
      '副总裁': 4.0,
      '总裁': 5.0,
      '董事长': 6.0,
      '创业者': 3.0, // 高风险高回报
    };
    
    const careerMultiplier = careerMultipliers[career] || 1.0;
    growth *= careerMultiplier;
    
    // 技能加成
    const skillBonus = skill * 0.1;
    growth += skillBonus;
    
    // 运气因素
    growth += luckFactor;
    
    // 随机波动
    const randomVariation = (Math.random() - 0.5) * 10;
    growth += randomVariation;
    
    return Math.round(growth);
  }
  
  /**
   * 检查天赋触发条件
   */
  static checkTalentTriggers(
    talents: Array<{ name: string; revealed: boolean }>,
    currentState: PlayerProfile,
    decision: string
  ): string | null {
    const unrevealedTalents = talents.filter(t => !t.revealed);
    
    for (const talent of unrevealedTalents) {
      if (this.checkTalentCondition(talent.name, currentState, decision)) {
        return talent.name;
      }
    }
    
    return null;
  }
  
  /**
   * 检查天赋条件
   */
  private static checkTalentCondition(
    talentName: string,
    state: PlayerProfile,
    decision: string
  ): boolean {
    const conditions: Record<string, () => boolean> = {
      '工程直觉': () =>
        state.dna.interests.includes('R') &&
        state.attributes.skill >= 70 &&
        (state.career?.includes('工程') || state.career?.includes('技术') || false),

      '商业嗅觉': () =>
        state.dna.interests.includes('E') &&
        state.dna.lifeGoal === 'B' &&
        (decision.includes('创业') || decision.includes('投资')),

      '文理双通': () =>
        state.dna.academics.math >= 85 &&
        state.dna.academics.chinese >= 85 &&
        state.attributes.skill >= 60 &&
        state.attributes.reputation >= 50,

      '社交资本': () =>
        state.dna.interests.includes('S') &&
        state.attributes.reputation >= 70 &&
        (decision.includes('社交') || decision.includes('人脉')),

      '系统整合力': () => {
        const careerHistory = ['技术', '管理', '商务'];
        const hasDiverseExperience = careerHistory.some(career =>
          state.career?.includes(career)
        );
        return hasDiverseExperience && state.attributes.skill >= 75;
      },

      '风险控制': () =>
        state.dna.cognitiveStyle === 'A' &&
        state.personality.risk <= 40 &&
        decision.includes('风险') &&
        !decision.includes('冒险'),

      '长期主义': () =>
        state.personality.vision >= 80 &&
        state.currentAge >= 40 &&
        (decision.includes('长期') || decision.includes('规划')),
    };
    
    const condition = conditions[talentName];
    return condition ? condition() : false;
  }
  
  /**
   * 生成决策风险等级
   */
  static calculateRiskLevel(
    decision: string,
    personality: PersonalitySet,
    currentAge: number
  ): '低' | '中' | '高' | '极高' {
    const riskKeywords = {
      极高: ['创业', '转行', '移民', '大额投资'],
      高: ['跳槽', '深造', '购房', '重大决策'],
      中: ['学习', '社交', '健身', '常规投资'],
      低: ['维持现状', '休息', '基础学习', '日常事务']
    };
    
    // 检查决策中的关键词
    for (const [level, keywords] of Object.entries(riskKeywords)) {
      if (keywords.some(keyword => decision.includes(keyword))) {
        return level as any;
      }
    }
    
    // 根据人格调整
    const riskTendency = personality.risk;
    if (riskTendency >= 70) return '高';
    if (riskTendency >= 40) return '中';
    return '低';
  }
  
  /**
   * 验证游戏状态
   */
  static validateGameState(state: PlayerProfile): boolean {
    // 验证年龄范围
    if (state.currentAge < 18 || state.currentAge > 120) {
      console.error('年龄范围无效:', state.currentAge);
      return false;
    }
    
    // 验证属性范围
    const attributes = state.attributes;
    for (const [key, value] of Object.entries(attributes)) {
      if (value < 0 || value > 100) {
        console.error('属性范围无效:', key, value);
        return false;
      }
    }
    
    // 验证人格范围
    const personality = state.personality;
    for (const [key, value] of Object.entries(personality)) {
      if (value < 0 || value > 100) {
        console.error('人格范围无效:', key, value);
        return false;
      }
    }
    
    // 验证年份逻辑
    const expectedAge = state.currentYear - state.birthYear;
    if (Math.abs(state.currentAge - expectedAge) > 2) {
      console.error('年龄与年份不匹配:', state.currentAge, expectedAge);
      return false;
    }
    
    return true;
  }
  
  /**
   * 生成游戏统计
   */
  static generateGameStats(profile: PlayerProfile, decisions: Decision[]): any {
    const totalYears = profile.currentYear - (profile.birthYear + 18);
    const activeYears = totalYears > 0 ? totalYears : 1;
    
    // 计算平均属性增长
    const attributeGrowth = Object.entries(profile.attributes).map(([key, value]) => {
      const initialValue = this.getInitialAttributeValue(key, profile.dna);
      return {
        attribute: key,
        growth: value - initialValue,
        growthRate: ((value - initialValue) / activeYears).toFixed(2)
      };
    });
    
    // 计算决策类型分布
    const decisionTypes = decisions.reduce((acc, decision) => {
      const type = this.classifyDecisionType(decision.choice);
      acc[type] = (acc[type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    // 计算成功/失败比率
    const successDecisions = decisions.filter(d => 
      d.summary?.includes('成功') || d.summary?.includes('进展') || d.summary?.includes('提升')
    ).length;
    
    const failureDecisions = decisions.filter(d =>
      d.summary?.includes('失败') || d.summary?.includes('挫折') || d.summary?.includes('下降')
    ).length;
    
    const neutralDecisions = decisions.length - successDecisions - failureDecisions;
    
    return {
      gameDuration: `${totalYears}年 (${profile.birthYear + 18}-${profile.currentYear})`,
      totalDecisions: decisions.length,
      decisionTypes,
      successRate: `${((successDecisions / decisions.length) * 100 || 0).toFixed(1)}%`,
      attributeGrowth,
      keyMilestones: this.extractKeyMilestones(decisions),
      lifeBalance: this.calculateLifeBalance(profile.attributes),
    };
  }
  
  /**
   * 获取初始属性值
   */
  private static getInitialAttributeValue(attribute: string, dna: any): number {
    const baseValues: Record<string, number> = {
      energy: 78,
      wealth: 18 + dna.familyResources.wealth,
      health: 88,
      skill: 40 + Math.floor((dna.academics.math + dna.academics.science) / 6),
      reputation: 10 + Math.floor(dna.familyResources.connections / 3),
      happiness: 58 + Math.floor(dna.familyResources.education / 4),
    };
    
    return baseValues[attribute] || 50;
  }
  
  /**
   * 分类决策类型
   */
  private static classifyDecisionType(decision: string): string {
    const categories = {
      学业: ['学习', '考试', '专业', '学校'],
      职业: ['工作', '职位', '跳槽', '晋升', '创业'],
      家庭: ['结婚', '子女', '家庭', '父母'],
      健康: ['健康', '运动', '饮食', '休息'],
      财务: ['投资', '消费', '储蓄', '理财'],
      社交: ['朋友', '社交', '人脉', '关系'],
    };
    
    for (const [category, keywords] of Object.entries(categories)) {
      if (keywords.some(keyword => decision.includes(keyword))) {
        return category;
      }
    }
    
    return '其他';
  }
  
  /**
   * 提取关键里程碑
   */
  private static extractKeyMilestones(decisions: Decision[]): any[] {
    return decisions
      .filter(d => {
        const summary = d.summary?.toLowerCase() || '';
        return summary.includes('重大') || 
               summary.includes('转折') || 
               summary.includes('首次') || 
               summary.includes('突破') ||
               d.age === 25 || d.age === 35 || d.age === 45;
      })
      .slice(0, 5)
      .map(d => ({
        year: d.year,
        age: d.age,
        event: d.choice.substring(0, 30) + (d.choice.length > 30 ? '...' : ''),
        impact: d.summary,
      }));
  }
  
  /**
   * 计算生活平衡
   */
  private static calculateLifeBalance(attributes: AttributeSet): string {
    const scores = {
      工作: (attributes.skill + attributes.reputation) / 2,
      财富: attributes.wealth,
      健康: attributes.health,
      幸福: attributes.happiness,
      精力: attributes.energy,
    };
    
    const minScore = Math.min(...Object.values(scores));
    const maxScore = Math.max(...Object.values(scores));
    const balanceScore = 100 - (maxScore - minScore);
    
    if (balanceScore >= 80) return '非常均衡';
    if (balanceScore >= 60) return '相对均衡';
    if (balanceScore >= 40) return '有所侧重';
    return '失衡严重';
  }
}