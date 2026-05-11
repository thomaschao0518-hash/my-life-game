/**
 * GameEngine unit tests
 * Tests the core game rule logic from the My Life v4.3 PRD Chapter 4.
 */
import { GameEngine } from '../game-engine';
import type { PlayerProfile, Decision, AttributeSet, PersonalitySet, SyncData } from '../../types';

// ---- Helpers ----

function makeProfile(overrides: Partial<PlayerProfile> = {}): PlayerProfile {
  return {
    id: 'test-1',
    user_id: 'user-1',
    playerName: '测试玩家',
    birthYear: 1980,
    note: '',
    createdAt: '2026-01-01T00:00:00Z',
    lastUpdated: '2026-01-01T00:00:00Z',
    status: 'active',
    dna: {
      interests: ['I', 'E'],
      cognitiveStyle: 'A',
      academics: { math: 80, science: 75, chinese: 70, english: 65, history: 60 },
      familyResources: { wealth: 50, connections: 40, education: 60 },
      gaokaoScore: 600,
      gaokaoTotal: 750,
      lifeGoal: 'B',
    },
    talents: [
      { name: '适应性', description: '适应力强', revealed: true },
      { name: '商业嗅觉', description: '商业机会识别', revealed: false },
    ],
    currentYear: 1998,
    currentAge: 18,
    location: '北京',
    career: '学生',
    attributes: { energy: 78, wealth: 30, health: 88, skill: 40, reputation: 10, happiness: 70 },
    personality: { risk: 50, discipline: 60, vision: 40, emotion: 50 },
    family: { marriage: 'single', spouse: null, children: [] },
    finalReport: null,
    ...overrides,
  };
}

function makeSyncData(overrides: Partial<SyncData> = {}): SyncData {
  return {
    gameId: 'test-1',
    year: 2000,
    age: 20,
    location: '北京',
    decision: '报考计算机专业',
    summary: '选择了前景广阔的专业',
    career: '大学生',
    worldNews: '互联网行业蓬勃发展',
    talentRevealed: null,
    attributes: { energy: 75, wealth: 32, health: 86, skill: 45, reputation: 12, happiness: 72 },
    personality: { risk: 48, discipline: 62, vision: 42, emotion: 50 },
    family: { marriage: 'single', spouse: '', children: '' },
    ...overrides,
  };
}

// ---- applyDecisionEffects ----

describe('GameEngine.applyDecisionEffects', () => {
  it('should update current state from sync data', () => {
    const profile = makeProfile();
    const sync = makeSyncData({ year: 2002, age: 22, location: '上海', career: '软件工程师' });

    const result = GameEngine.applyDecisionEffects(profile, '去上海工作', sync);

    expect(result.currentYear).toBe(2002);
    expect(result.currentAge).toBe(22);
    expect(result.location).toBe('上海');
    expect(result.career).toBe('软件工程师');
  });

  it('should copy attributes and personality from sync data', () => {
    const profile = makeProfile();
    const sync = makeSyncData({
      attributes: { energy: 50, wealth: 60, health: 40, skill: 70, reputation: 30, happiness: 80 },
      personality: { risk: 60, discipline: 50, vision: 70, emotion: 40 },
    });

    const result = GameEngine.applyDecisionEffects(profile, '冒险创业', sync);

    expect(result.attributes).toEqual(sync.attributes);
    expect(result.personality).toEqual(sync.personality);
  });

  it('should mark game as completed when age >= 65', () => {
    const profile = makeProfile();
    const sync = makeSyncData({ year: 2045, age: 65 });

    const result = GameEngine.applyDecisionEffects(profile, '退休', sync);

    expect(result.status).toBe('completed');
  });

  it('should mark game as completed when health <= 10', () => {
    const profile = makeProfile();
    const sync = makeSyncData({ attributes: { energy: 10, wealth: 50, health: 8, skill: 50, reputation: 50, happiness: 30 } });

    const result = GameEngine.applyDecisionEffects(profile, '忽视健康', sync);

    expect(result.status).toBe('completed');
  });
});

// ---- checkGameEndConditions ----

describe('GameEngine.checkGameEndConditions', () => {
  it('returns true when age >= 65', () => {
    expect(GameEngine.checkGameEndConditions(makeProfile({ currentAge: 65 }))).toBe(true);
    expect(GameEngine.checkGameEndConditions(makeProfile({ currentAge: 70 }))).toBe(true);
  });

  it('returns true when health <= 10', () => {
    const profile = makeProfile({ attributes: { energy: 50, wealth: 50, health: 5, skill: 50, reputation: 50, happiness: 50 } });
    expect(GameEngine.checkGameEndConditions(profile)).toBe(true);
  });

  it('returns true when status is already completed', () => {
    expect(GameEngine.checkGameEndConditions(makeProfile({ status: 'completed' }))).toBe(true);
  });

  it('returns false for a healthy young player', () => {
    const profile = makeProfile({ currentAge: 25, attributes: { energy: 80, wealth: 50, health: 90, skill: 50, reputation: 50, happiness: 70 } });
    expect(GameEngine.checkGameEndConditions(profile)).toBe(false);
  });
});

// ---- calculateTimeSpan ----

describe('GameEngine.calculateTimeSpan', () => {
  it('returns 1 year for university age (18-21)', () => {
    expect(GameEngine.calculateTimeSpan(18)).toBe(1);
    expect(GameEngine.calculateTimeSpan(20)).toBe(1);
  });

  it('returns 2 years for early career (22-29)', () => {
    expect(GameEngine.calculateTimeSpan(25)).toBe(2);
  });

  it('returns 3 years for mid career (30-44)', () => {
    expect(GameEngine.calculateTimeSpan(35)).toBe(3);
  });

  it('returns 4 years for middle age (45-54)', () => {
    expect(GameEngine.calculateTimeSpan(50)).toBe(4);
  });

  it('returns 5 years for late life (55+)', () => {
    expect(GameEngine.calculateTimeSpan(60)).toBe(5);
    expect(GameEngine.calculateTimeSpan(80)).toBe(5);
  });
});

// ---- calculateHealthDecay ----

describe('GameEngine.calculateHealthDecay', () => {
  it('has zero decay for players under 30', () => {
    expect(GameEngine.calculateHealthDecay(25, 90, [])).toBe(0);
  });

  it('increases decay with age', () => {
    expect(GameEngine.calculateHealthDecay(35, 80, [])).toBe(1);
    expect(GameEngine.calculateHealthDecay(45, 70, [])).toBe(2);
    expect(GameEngine.calculateHealthDecay(55, 60, [])).toBe(3);
    expect(GameEngine.calculateHealthDecay(65, 50, [])).toBe(4);
  });

  it('applies lifestyle adjustments', () => {
    // Sedentary lifestyle adds decay
    const withBadHabits = GameEngine.calculateHealthDecay(30, 80, [2, 1]);
    expect(withBadHabits).toBeGreaterThan(0);

    // Good habits offset (negative factors reduce decay)
    const withGoodHabits = GameEngine.calculateHealthDecay(30, 80, [-1, -2]);
    expect(withGoodHabits).toBeLessThanOrEqual(0); // clamped to 0 minimum
  });

  it('caps maximum decay at 5', () => {
    const extremeDecay = GameEngine.calculateHealthDecay(70, 20, [5, 5, 5]);
    expect(extremeDecay).toBeLessThanOrEqual(5);
  });
});

// ---- calculateWealthGrowth ----

describe('GameEngine.calculateWealthGrowth', () => {
  it('returns different growth for different career levels', () => {
    const internGrowth = GameEngine.calculateWealthGrowth(25, 20, '实习生', 50, 0);
    const managerGrowth = GameEngine.calculateWealthGrowth(35, 50, '经理', 70, 0);

    // Manager should earn more than intern
    expect(managerGrowth).toBeGreaterThan(internGrowth);
  });

  it('includes skill bonus', () => {
    const lowSkill = GameEngine.calculateWealthGrowth(30, 30, '专员', 20, 0);
    const highSkill = GameEngine.calculateWealthGrowth(30, 30, '专员', 80, 0);
    expect(highSkill).toBeGreaterThan(lowSkill);
  });

  it('returns a round number', () => {
    const growth = GameEngine.calculateWealthGrowth(35, 50, '经理', 70, 0);
    expect(Number.isInteger(growth)).toBe(true);
  });
});

// ---- calculateCareerPath ----

describe('GameEngine.calculateCareerPath', () => {
  it('promotes high-skill player', () => {
    const result = GameEngine.calculateCareerPath('专员', 30, 95, 90);
    expect(result).not.toBe('专员'); // Should promote
    expect(['高级专员', '主管', '经理']).toContain(result);
  });

  it('keeps low-skill player at current level', () => {
    const result = GameEngine.calculateCareerPath('初级员工', 22, 30, 20);
    expect(result).toBe('初级员工');
  });

  it('handles unknown career gracefully', () => {
    const result = GameEngine.calculateCareerPath('不存在的职位', 30, 80, 80);
    expect(result).toBe('不存在的职位');
  });
});

// ---- calculateRiskLevel ----

describe('GameEngine.calculateRiskLevel', () => {
  it('classifies 创业 as 极高 risk', () => {
    const result = GameEngine.calculateRiskLevel('开始创业', { risk: 50, discipline: 50, vision: 50, emotion: 50 }, 30);
    expect(result).toBe('极高');
  });

  it('classifies 跳槽 as 高 risk', () => {
    const result = GameEngine.calculateRiskLevel('决定跳槽', { risk: 50, discipline: 50, vision: 50, emotion: 50 }, 30);
    expect(result).toBe('高');
  });

  it('classifies 学习 as 中 risk', () => {
    const result = GameEngine.calculateRiskLevel('继续学习', { risk: 50, discipline: 50, vision: 50, emotion: 50 }, 25);
    expect(result).toBe('中');
  });

  it('classifies 维持现状 as 低 risk', () => {
    const result = GameEngine.calculateRiskLevel('维持现状', { risk: 50, discipline: 50, vision: 50, emotion: 50 }, 30);
    expect(result).toBe('低');
  });

  it('adjusts by personality risk tendency when no keyword matches', () => {
    const highRiskPerson = GameEngine.calculateRiskLevel('普通决定', { risk: 80, discipline: 50, vision: 50, emotion: 50 }, 30);
    const lowRiskPerson = GameEngine.calculateRiskLevel('普通决定', { risk: 20, discipline: 50, vision: 50, emotion: 50 }, 30);
    expect(highRiskPerson).toBe('高');
    expect(lowRiskPerson).toBe('低');
  });
});

// ---- validateGameState ----

describe('GameEngine.validateGameState', () => {
  it('rejects invalid age range', () => {
    const tooYoung = makeProfile({ currentAge: 10 });
    expect(GameEngine.validateGameState(tooYoung)).toBe(false);
  });

  it('rejects out-of-range attributes', () => {
    const badProfile = makeProfile({ attributes: { energy: 150, wealth: 50, health: 50, skill: 50, reputation: 50, happiness: 50 } });
    expect(GameEngine.validateGameState(badProfile)).toBe(false);
  });

  it('rejects out-of-range personality', () => {
    const badProfile = makeProfile({ personality: { risk: -10, discipline: 50, vision: 50, emotion: 50 } });
    expect(GameEngine.validateGameState(badProfile)).toBe(false);
  });

  it('rejects age-year mismatch', () => {
    const badProfile = makeProfile({ birthYear: 1980, currentYear: 2020, currentAge: 20 });
    // 2020 - 1980 = 40, but age is 20 → mismatch > 2
    expect(GameEngine.validateGameState(badProfile)).toBe(false);
  });

  it('accepts a valid profile', () => {
    const valid = makeProfile();
    expect(GameEngine.validateGameState(valid)).toBe(true);
  });
});

// ---- talent triggers ----

describe('GameEngine.checkTalentTriggers', () => {
  it('returns null when no conditions are met', () => {
    const talents = [{ name: '商业嗅觉', revealed: false }];
    const profile = makeProfile();
    const result = GameEngine.checkTalentTriggers(talents, profile, '普通决策');
    // 商业嗅觉 requires E interest + lifeGoal B + 创业/投资 keyword
    expect(result).toBeNull();
  });

  it('triggers 商业嗅觉 for E-type player making investment decision', () => {
    const talents = [{ name: '商业嗅觉', revealed: false }];
    const profile = makeProfile({
      dna: {
        ...makeProfile().dna,
        interests: ['E', 'C'],
        lifeGoal: 'B',
      },
    });
    const result = GameEngine.checkTalentTriggers(talents, profile, '决定创业开公司');
    expect(result).toBe('商业嗅觉');
  });

  it('does not trigger already-revealed talents', () => {
    const talents = [{ name: '商业嗅觉', revealed: true }];
    const profile = makeProfile({
      dna: { ...makeProfile().dna, interests: ['E', 'C'], lifeGoal: 'B' },
    });
    const result = GameEngine.checkTalentTriggers(talents, profile, '决定创业');
    expect(result).toBeNull();
  });
});

// ---- generateWorldNews ----

describe('GameEngine.generateWorldNews', () => {
  it('returns known historical event for mapped years', () => {
    expect(GameEngine.generateWorldNews(1978)).toContain('改革开放');
    expect(GameEngine.generateWorldNews(2001)).toContain('WTO');
    expect(GameEngine.generateWorldNews(2008)).toContain('金融危机');
    expect(GameEngine.generateWorldNews(2020)).toContain('新冠');
  });

  it('returns generic message for unmapped years', () => {
    const result = GameEngine.generateWorldNews(1985);
    expect(result).toContain('1985');
    expect(result).toContain('机遇与挑战');
  });
});

// ---- generateGameStats ----

describe('GameEngine.generateGameStats', () => {
  it('returns stats object with expected keys', () => {
    const profile = makeProfile({ currentYear: 2018, birthYear: 1980 });
    const decisions: Decision[] = [];

    const stats = GameEngine.generateGameStats(profile, decisions);

    expect(stats).toHaveProperty('gameDuration');
    expect(stats).toHaveProperty('totalDecisions');
    expect(stats).toHaveProperty('decisionTypes');
    expect(stats).toHaveProperty('successRate');
    expect(stats).toHaveProperty('attributeGrowth');
    expect(stats).toHaveProperty('keyMilestones');
    expect(stats).toHaveProperty('lifeBalance');
  });

  it('counts decisions correctly', () => {
    const profile = makeProfile();
    const decisions: Decision[] = [
      { id: '1', game_id: 'g1', year: 2000, age: 20, location: '北京', career: '学生', choice: '学习编程', summary: '技能提升', attributesBefore: {} as any, attributesAfter: {} as any, personalityAfter: {} as any, familySnapshot: {} as any, worldNews: '', talentRevealed: null, createdAt: '' },
      { id: '2', game_id: 'g1', year: 2002, age: 22, location: '北京', career: '工程师', choice: '跳槽', summary: '职业进展', attributesBefore: {} as any, attributesAfter: {} as any, personalityAfter: {} as any, familySnapshot: {} as any, worldNews: '', talentRevealed: null, createdAt: '' },
    ];

    const stats = GameEngine.generateGameStats(profile, decisions);
    expect(stats.totalDecisions).toBe(2);
  });
});
