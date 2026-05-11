import { GameEngine } from '@/lib/game-engine';

describe('GameEngine', () => {
  beforeEach(() => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  const mockProfile = {
    currentAge: 25,
    currentYear: 2000,
    birthYear: 1975,
    location: 'Beijing',
    career: 'Software Engineer',
    status: 'active',
    dna: {
      interests: ['R', 'I'],
      cognitiveStyle: 'A',
      academics: {
        math: 85,
        science: 80,
        chinese: 75,
        foreignLanguage: 70,
        historyPolitics: 65,
      },
      familyResources: {
        wealth: 60,
        connections: 50,
        education: 70,
      },
      gaokaoScore: 575,
      gaokaoTotal: 710,
      lifeGoal: 'B',
    },
    talents: [
      { name: '工程直觉', description: '技术理解能力强', revealed: false },
      { name: '学习能力', description: '学习速度快', revealed: true },
    ],
    attributes: {
      energy: 80,
      wealth: 50,
      health: 90,
      skill: 70,
      reputation: 60,
      happiness: 75,
    },
    personality: {
      risk: 50,
      discipline: 70,
      vision: 60,
      emotion: 40,
    },
    family: {
      marriage: 'single',
      spouse: null,
      children: [],
    },
  };

  describe('checkGameEndConditions', () => {
    it('should return true when age >= 65', () => {
      const profile = {
        ...mockProfile,
        currentAge: 65,
        attributes: { ...mockProfile.attributes, health: 80 },
      };
      const result = GameEngine.checkGameEndConditions(profile);
      expect(result).toBe(true);
    });

    it('should return true when health <= 10', () => {
      const profile = {
        ...mockProfile,
        currentAge: 40,
        attributes: { ...mockProfile.attributes, health: 10 },
      };
      const result = GameEngine.checkGameEndConditions(profile);
      expect(result).toBe(true);
    });

    it('should return false when conditions not met', () => {
      const profile = {
        ...mockProfile,
        currentAge: 40,
        attributes: { ...mockProfile.attributes, health: 80 },
      };
      const result = GameEngine.checkGameEndConditions(profile);
      expect(result).toBe(false);
    });
  });

  describe('calculateTimeSpan', () => {
    it('should return 1 year for college age (18-21)', () => {
      expect(GameEngine.calculateTimeSpan(18)).toBe(1);
      expect(GameEngine.calculateTimeSpan(20)).toBe(1);
    });

    it('should return 2 years for early career (22-29)', () => {
      expect(GameEngine.calculateTimeSpan(22)).toBe(2);
      expect(GameEngine.calculateTimeSpan(25)).toBe(2);
    });

    it('should return 3 years for mid career (30-44)', () => {
      expect(GameEngine.calculateTimeSpan(30)).toBe(3);
      expect(GameEngine.calculateTimeSpan(40)).toBe(3);
    });

    it('should return 4 years for late career (45-54)', () => {
      expect(GameEngine.calculateTimeSpan(45)).toBe(4);
      expect(GameEngine.calculateTimeSpan(50)).toBe(4);
    });

    it('should return 5 years for retirement age (55+)', () => {
      expect(GameEngine.calculateTimeSpan(55)).toBe(5);
      expect(GameEngine.calculateTimeSpan(65)).toBe(5);
    });
  });

  describe('calculateCareerPath', () => {
    it('should promote when skill and reputation are high', () => {
      const currentCareer = '专员';
      const age = 30;
      const skill = 85;
      const reputation = 80;

      const result = GameEngine.calculateCareerPath(currentCareer, age, skill, reputation);
      expect(result).toBe('主管'); // 快速晋升
    });

    it('should maintain current career when skill is low', () => {
      const currentCareer = '专员';
      const age = 30;
      const skill = 50;
      const reputation = 60;

      const result = GameEngine.calculateCareerPath(currentCareer, age, skill, reputation);
      expect(result).toBe('专员'); // 保持现状
    });

    it('should handle unknown career gracefully', () => {
      const currentCareer = '未知职业';
      const age = 30;
      const skill = 80;
      const reputation = 70;

      const result = GameEngine.calculateCareerPath(currentCareer, age, skill, reputation);
      expect(result).toBe('未知职业'); // 保持不变
    });
  });

  describe('generateWorldNews', () => {
    it('should return specific news for historical years', () => {
      expect(GameEngine.generateWorldNews(1992)).toBe('邓小平南巡讲话，市场经济加速');
      expect(GameEngine.generateWorldNews(2008)).toBe('全球金融危机，经济衰退');
      expect(GameEngine.generateWorldNews(2020)).toBe('新冠疫情爆发，全球影响');
    });

    it('should return generic news for non-historical years', () => {
      const result = GameEngine.generateWorldNews(1995);
      expect(result).toContain('1995年');
      expect(result).toContain('时代继续前进');
    });
  });

  describe('checkTalentTriggers', () => {
    it('should reveal talent when conditions met', () => {
      const talents = [
        { name: '工程直觉', revealed: false },
        { name: '商业嗅觉', revealed: false },
      ];

      const profile = {
        ...mockProfile,
        dna: { ...mockProfile.dna, interests: ['R'], lifeGoal: 'B' },
        attributes: { ...mockProfile.attributes, skill: 75 },
        career: '技术经理',
      };

      const decision = '创业投资项目';

      const result = GameEngine.checkTalentTriggers(talents, profile, decision);
      expect(result).toBe('工程直觉'); // 根据当前实现，工程直觉条件优先匹配
    });

    it('should return null when no talent conditions met', () => {
      const talents = [
        { name: '工程直觉', revealed: false },
      ];

      const profile = {
        ...mockProfile,
        dna: { ...mockProfile.dna, interests: ['S'] }, // 不匹配工程直觉
      };

      const decision = '日常事务';

      const result = GameEngine.checkTalentTriggers(talents, profile, decision);
      expect(result).toBeNull();
    });
  });

  describe('calculateRiskLevel', () => {
    const personality = { risk: 50, discipline: 60, vision: 55, emotion: 45 };

    it('should identify high risk decisions', () => {
      expect(GameEngine.calculateRiskLevel('创业新项目', personality, 30)).toBe('极高');
      expect(GameEngine.calculateRiskLevel('转行到新行业', personality, 30)).toBe('极高');
    });

    it('should identify medium risk decisions', () => {
      expect(GameEngine.calculateRiskLevel('跳槽', personality, 30)).toBe('高');
      expect(GameEngine.calculateRiskLevel('购房', personality, 30)).toBe('高');
    });

    it('should identify low risk decisions', () => {
      expect(GameEngine.calculateRiskLevel('日常学习', personality, 30)).toBe('中');
      expect(GameEngine.calculateRiskLevel('维持现状', personality, 30)).toBe('低');
    });

    it('should adjust based on personality risk tendency', () => {
      const highRiskPersonality = { ...personality, risk: 80 };
      const result = GameEngine.calculateRiskLevel('常规决策', highRiskPersonality, 30);
      expect(result).toBe('高');
    });
  });

  describe('validateGameState', () => {
    it('should validate correct game state', () => {
      const profile = {
        ...mockProfile,
        currentAge: 25,
        currentYear: 2000,
        birthYear: 1975,
        attributes: { energy: 80, wealth: 50, health: 90, skill: 70, reputation: 60, happiness: 75 },
        personality: { risk: 50, discipline: 70, vision: 60, emotion: 40 },
      };
      const result = GameEngine.validateGameState(profile);
      expect(result).toBe(true);
    });

    it('should reject invalid age range', () => {
      const profile = {
        ...mockProfile,
        currentAge: 150, // 无效年龄
        currentYear: 2125,
        birthYear: 1975,
      };
      const result = GameEngine.validateGameState(profile);
      expect(result).toBe(false);
    });

    it('should reject invalid attribute values', () => {
      const profile = {
        ...mockProfile,
        attributes: { ...mockProfile.attributes, energy: 150 }, // 超出范围
      };
      const result = GameEngine.validateGameState(profile);
      expect(result).toBe(false);
    });

    it('should reject mismatched age and year', () => {
      const profile = {
        ...mockProfile,
        currentAge: 25,
        currentYear: 2000,
        birthYear: 1980, // 应该是1975
      };
      const result = GameEngine.validateGameState(profile);
      expect(result).toBe(false);
    });
  });
});