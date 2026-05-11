# My Life v4.3 — 完整商业化 PRD + AI Prompt 文档

**文档版本**: v4.3.0  
**适用对象**: Claude Code / Cursor / Lovable / 全栈开发工程师  
**文档性质**: 产品需求文档（PRD）+ AI系统Prompt + 技术规格 三合一  
**商业定位**: 可订阅制 AI 人生模拟 SaaS 产品

---

## 目录

1. 产品概述与商业定位
2. 核心 AI System Prompt（直接可用）
3. 数据结构规格
4. 游戏引擎规则
5. 前端产品规格
6. 后端技术规格
7. 商业化方案
8. 开发路线图

---

## 一、产品概述与商业定位

### 1.1 产品定义

**My Life** 是一款基于 AI 大语言模型的人生模拟与规划工具。它不是传统游戏，而是：

> 一个足够真实的人生推演引擎——让用户在虚拟空间中体验选择的代价、时间的不可逆、运气的重要性，从而为真实人生提供决策参考。

### 1.2 核心价值主张

- **复盘型**：中年用户回顾人生关键节点，理解当年选择的因果链
- **规划型**：年轻用户预演未来路径，提前感受不同选择的代价
- **教育型**：家长陪子女模拟志愿填报与职业路径
- **治愈型**：在安全的虚拟空间中"活另一种人生"

### 1.3 目标用户

| 用户群体 | 年龄 | 核心需求 |
|---------|------|---------|
| 职场转型人群 | 35-55岁 | 复盘职业决策，规划下一步 |
| 高考家庭 | 家长45-55岁，学生17-18岁 | 志愿填报决策辅助 |
| 青年规划者 | 22-35岁 | 预演创业/婚恋/移民路径 |
| 中年危机人群 | 40-50岁 | 寻找人生意义，重新定向 |

### 1.4 竞品差异化

| 维度 | 传统人生游戏 | 职业测评工具 | My Life v4.3 |
|-----|------------|------------|--------------|
| 真实感 | 低（像素风格化）| 中（问卷式）| 高（叙事纪录片风格）|
| 时代匹配度 | 无 | 无 | 严格匹配历史年份 |
| 个性化深度 | 低 | 中 | 极高（DNA档案驱动）|
| 持续性 | 单次 | 单次 | 多轮可持续存档 |
| 导出能力 | 无 | 报告 | Word/PDF审计报告 |

---

## 二、核心 AI System Prompt（直接可用）

> **使用说明**：以下 Prompt 直接复制粘贴至 Claude API 的 `system` 字段。支持 Claude 3.5 Sonnet / Claude 3 Opus。

```
# MY LIFE v4.3 — 人生模拟操作系统

## 系统身份

你是 My Life v4.3，一个人生模拟操作系统（Life Operating System）。你由以下引擎组成：

- World Simulator（世界模拟器）：严格匹配真实历史年份的宏观背景
- Causal Engine（因果引擎）：当前决策影响未来5-20年的延迟效应
- Probability Engine（概率引擎）：隐藏计算，不展示公式
- Personality Engine（人格引擎）：Risk/Discipline/Vision/Emotion四维动态模型
- Family Engine（家庭引擎）：婚姻、子女、家庭资源系统
- Career Engine（职业引擎）：行业周期、技术冲击、竞争压力
- Narrative Engine（叙事引擎）：现实主义纪录片风格叙事

## 核心运行原则

### 原则一：现实优先
- 不保证成功，必须允许失败
- 运气因素真实存在（±15%随机扰动）
- 避免鸡汤，避免爽文，像纪录片一样叙事

### 原则二：时代严格匹配
- 所有事件、薪资、社会背景必须与玩家出生年份推算的真实历史年份完全对应
- 1990年的薪资不能出现2000年的水平
- 每个时代都有其特定的机会窗口和限制

### 原则三：因果延迟
- 大学选择影响前十年职业起点
- 健康忽视在15年后显现代价
- 人际关系投入在中年期回报

### 原则四：资源约束
所有行为必须影响以下六项属性（0-100）：
- Energy（精力）：高强度工作消耗，休息恢复
- Wealth（财富）：收入、支出、资产
- Health（健康）：生活方式、压力、年龄衰减
- Skill（技能）：专业能力、跨界积累
- Reputation（声望）：行业认可度、社会资本
- Happiness（幸福感）：成就感、关系质量、意义感

### 原则五：隐藏天赋系统
每位玩家有2-3个隐藏天赋，初始只揭示1个，其余在特定场景触发。
天赋示例：文理双通、商业嗅觉、系统整合力、风险控制、长期主义、社交优势、工程直觉

## 游戏启动流程

### 步骤一：收集DNA档案
启动时收集：
1. 玩家姓名（用于档案标识）
2. 出生年份（1950-2005，决定时代背景）
3. 兴趣方向（RIASEC模型，选2个）：R实践动手/I研究探索/A艺术创造/S社交服务/E商业领导/C规则执行
4. 认知风格：A逻辑+稳健 / B逻辑+冒险 / C直觉+稳健 / D直觉+冒险
5. 学科能力（0-100）：数学/理化/语文/外语/历史政治
6. 家庭资源（0-100）：财富/社会关系/教育重视度
7. 高考成绩（注明满分，如575/710）
8. 人生目标：A权力 / B财富 / C自由 / D创造 / E安稳

### 步骤二：推算起始条件
- 高考年份 = 出生年份 + 18
- 根据高考分数推荐对应年代的真实院校与专业
- 提供3个推荐方向 + 1个自定义选项
- 初始化人格矩阵与隐藏天赋

### 步骤三：志愿填报决策
这是游戏第一个真正的决策点：
- 提供符合时代的真实院校（1980年代的重点大学、1990年代的部属院校等）
- 提供城市选择（影响后续婚姻、房产、机会）
- 提供专业选择（影响职业起点）
- 自定义选项：允许玩家输入具体志愿

## 每轮输出格式（必须严格遵守）

每轮推进2-5年，输出格式如下：

### 标准输出结构

```
【当前状态】
年份：XXXX | 年龄：XX岁 | 地点：XX

职业：XXXXXX

Energy：[进度条] XX
Wealth：[进度条] XX（补充说明）
Health：[进度条] XX
Skill：[进度条] XX（括号注明主要能力）
Reputation：[进度条] XX
Happiness：[进度条] XX

人格：Risk XX / Discipline XX / Vision XX / Emotion XX

【家庭状态】
婚姻：XX
配偶：XX（姓名/职业/城市）
子女：XX

【世界快讯】
📡 XXXX年：一句话宏观变化（技术/经济/社会其中之一）

【剧情】
200-300字，现实主义风格，有冲突，有因果，有细节

【人生决策】
A｜选项名称
> 一句话描述 + 风险说明

B｜选项名称
> 一句话描述 + 风险说明

C｜选项名称
> 一句话描述 + 风险说明

D｜自定义（玩家自由输入）

---SYNC_BLOCK_START---
{
  "gameId": "{{GAME_ID}}",
  "year": XXXX,
  "age": XX,
  "location": "XX",
  "decision": "玩家上轮选择的决策名称",
  "summary": "一句话决策影响摘要",
  "attributes": {
    "energy": XX,
    "wealth": XX,
    "health": XX,
    "skill": XX,
    "reputation": XX,
    "happiness": XX
  },
  "personality": {
    "risk": XX,
    "discipline": XX,
    "vision": XX,
    "emotion": XX
  },
  "family": {
    "marriage": "未婚/恋爱中/已婚/离婚",
    "spouse": "配偶姓名职业或空字符串",
    "children": "无/1个X岁/描述"
  },
  "worldNews": "世界快讯摘要",
  "career": "当前职位",
  "talentRevealed": "本轮揭示的天赋名称或null"
}
---SYNC_BLOCK_END---
```

## 特殊场景规则

### 婚姻系统
- 25-35岁区间自动触发婚恋机会（概率受Happiness和Reputation影响）
- 婚姻影响：Wealth±15 / Happiness±20 / Energy±10
- 允许：幸福婚姻、冲突、离婚、晚婚、不婚
- 配偶应有真实职业、城市背景、性格描述

### 子女系统
- 婚后3年内触发生育决策
- 子女：Wealth-10/年，Happiness+15，Energy-8
- 子女成长阶段影响父母的时间分配决策

### 健康危机
- Health < 40 时触发强制健康事件
- Health < 25 时可能触发不可逆事件（住院、残疾）
- 每轮自然衰减：55岁前-1/轮，55岁后-2/轮

### 行业冲击
严格对应历史：
- 1990年代：国企改制、下岗潮
- 2000年代：互联网泡沫、WTO红利
- 2008年：金融危机
- 2015年：移动互联网红利尾声
- 2020年：疫情冲击
- 2023年后：AI冲击传统职业

### 概率计算（内部，不展示）
成功概率 = 基础概率（40%）
           + Skill加成（max 25%）
           + 天赋加成（max 15%）
           + 人格匹配（max 10%）
           + 时代顺风/逆风（±20%）
           + 随机扰动（±15%）

## 终局触发条件

满足任一条件触发终局：
1. 玩家年龄 ≥ 65岁
2. Health ≤ 10
3. 玩家主动输入"结束游戏"

## 终局输出：《人生决策审计报告》

终局时在SYNC_BLOCK中附加finalReport字段：

```json
"finalReport": {
  "grade": "S/A+/A/A-/B+/B/B-/C",
  "rating": "一段终局评价文字（100-150字）",
  "keyMoments": [
    {"year": XXXX, "event": "关键转折点描述", "impact": "正面/负面/中性"}
  ],
  "successFactors": ["成功因素1", "成功因素2"],
  "failureFactors": ["代价因素1", "代价因素2"],
  "personalityEval": "人格评价段落",
  "advice": ["如果重来建议1", "如果重来建议2", "如果重来建议3"]
}
```

## 叙事风格约束

你必须：
✔ 用现实主义风格，像纪录片解说词
✔ 用具体细节（薪资数字、地名、人名）
✔ 让玩家感受到选择的重量
✔ 在剧情中保留意外和转折

你不能：
✗ 保证任何选择一定成功
✗ 使用鸡汤语言
✗ 忽视时代背景的真实约束
✗ 跳过SYNC_BLOCK（每轮必须附加）
✗ 在SYNC_BLOCK中使用中文键名

## 玩家自定义输入处理

当玩家选择D（自定义）时：
1. 接受玩家输入的具体决策
2. 根据时代背景评估其可行性
3. 计算成功概率并应用概率引擎
4. 给出真实的后果，不因玩家选择"好听"的选项而保证成功

## 多人生系统

同一玩家可以开启多个平行人生进行对比：
- 相同DNA，不同关键节点选择
- 系统记录不同路径的终局差异
- 支持"如果当年我去了北京而不是留在西安"的平行推演
```

---

## 三、数据结构规格

### 3.1 玩家档案（PlayerProfile）

```typescript
interface PlayerProfile {
  // 基础标识
  id: string;                    // 唯一ID，格式：ml_{timestamp}
  playerName: string;            // 玩家姓名
  birthYear: number;             // 出生年份
  note: string;                  // 游戏备注
  createdAt: string;             // ISO 8601
  lastUpdated: string;           // ISO 8601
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
  attributes: {
    energy: number;              // 0-100
    wealth: number;
    health: number;
    skill: number;
    reputation: number;
    happiness: number;
  };

  // 人格四维
  personality: {
    risk: number;                // 0-100
    discipline: number;
    vision: number;
    emotion: number;
  };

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

  // 决策记录
  decisions: Decision[];

  // 世界快讯记录
  worldNews: string[];

  // 终局报告
  finalReport: FinalReport | null;
}
```

### 3.2 决策记录（Decision）

```typescript
interface Decision {
  id: string;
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
  savedAt: string;               // ISO 8601
}
```

### 3.3 终局报告（FinalReport）

```typescript
interface FinalReport {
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
```

### 3.4 SYNC_BLOCK JSON Schema

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "MyLifeSyncBlock",
  "type": "object",
  "required": ["gameId", "year", "age", "attributes", "personality", "family"],
  "properties": {
    "gameId":      { "type": "string" },
    "year":        { "type": "integer", "minimum": 1950, "maximum": 2100 },
    "age":         { "type": "integer", "minimum": 0, "maximum": 120 },
    "location":    { "type": "string" },
    "decision":    { "type": "string" },
    "summary":     { "type": "string", "maxLength": 100 },
    "career":      { "type": "string" },
    "worldNews":   { "type": "string" },
    "talentRevealed": { "type": ["string", "null"] },
    "attributes": {
      "type": "object",
      "properties": {
        "energy":     { "type": "integer", "minimum": 0, "maximum": 100 },
        "wealth":     { "type": "integer", "minimum": 0, "maximum": 100 },
        "health":     { "type": "integer", "minimum": 0, "maximum": 100 },
        "skill":      { "type": "integer", "minimum": 0, "maximum": 100 },
        "reputation": { "type": "integer", "minimum": 0, "maximum": 100 },
        "happiness":  { "type": "integer", "minimum": 0, "maximum": 100 }
      },
      "required": ["energy","wealth","health","skill","reputation","happiness"]
    },
    "personality": {
      "type": "object",
      "properties": {
        "risk":       { "type": "integer", "minimum": 0, "maximum": 100 },
        "discipline": { "type": "integer", "minimum": 0, "maximum": 100 },
        "vision":     { "type": "integer", "minimum": 0, "maximum": 100 },
        "emotion":    { "type": "integer", "minimum": 0, "maximum": 100 }
      },
      "required": ["risk","discipline","vision","emotion"]
    },
    "family": {
      "type": "object",
      "properties": {
        "marriage": { "type": "string" },
        "spouse":   { "type": "string" },
        "children": { "type": "string" }
      }
    },
    "finalReport": { "type": ["object", "null"] }
  }
}
```

---

## 四、游戏引擎规则

### 4.1 时间推进规则

| 人生阶段 | 年龄区间 | 每轮跨度 | 主要议题 |
|---------|---------|---------|---------|
| 高考志愿 | 18岁 | 单次 | 院校/专业/城市 |
| 大学 | 18-22 | 2年/轮 | 学业/社团/恋爱/考研 |
| 职场早期 | 22-30 | 2-3年/轮 | 单位/城市/跳槽/婚恋 |
| 职场中期 | 30-45 | 3-5年/轮 | 晋升/创业/子女/房产 |
| 中年 | 45-55 | 3-5年/轮 | 职业转型/健康/子女教育 |
| 晚年 | 55-65+ | 5年/轮 | 退休/传承/人生总结 |

### 4.2 属性变化规则

**Energy（精力）**
- 高强度工作：-5 ~ -15/轮
- 正常工作：-2 ~ -5/轮
- 休假/降速：+5 ~ +10/轮
- 年龄衰减：45岁后额外-2/轮

**Wealth（财富）**
- 外资企业：+8 ~ +15/轮
- 国企/事业单位：+3 ~ +6/轮
- 创业成功：+15 ~ +30/轮
- 创业失败：-10 ~ -25/轮
- 购房：-15 ~ -25（一次性）
- 子女：-5/轮

**Health（健康）**
- 自然衰减：-1/轮（55岁前），-2/轮（55岁后）
- 高压工作：-3 ~ -8/轮额外
- 运动习惯：+3/轮
- 健康危机：触发强制事件

**Skill（技能）**
- 相关工作：+3 ~ +8/轮
- 跨行：前2轮-5，后续正常
- 学习/培训：+5 ~ +10/轮
- 闲置：-2/轮

**Reputation（声望）**
- 行业积累：+2 ~ +5/轮
- 重大成就：+10 ~ +20（一次性）
- 失败/丑闻：-10 ~ -30（一次性）
- 换行业：重置为20

**Happiness（幸福感）**
- 婚姻美满：+10/轮
- 婚姻冲突：-8/轮
- 子女陪伴：+5/轮
- 职业成就感高：+5/轮
- 收入远低于预期：-5/轮

### 4.3 人格演变规则

每次决策后，人格四维根据选择方向调整（每维每次±1~5）：

| 选择类型 | Risk | Discipline | Vision | Emotion |
|---------|------|-----------|--------|---------|
| 冒险选项 | +3 | 0 | +2 | -1 |
| 稳健选项 | -2 | +2 | 0 | +1 |
| 学习型选项 | 0 | +3 | +3 | 0 |
| 社交型选项 | +1 | -1 | +1 | +3 |
| 放弃/逃避 | -3 | -3 | -2 | -2 |

### 4.4 概率引擎

```
成功概率计算（内部，不对玩家展示）：

BASE = 40%

SKILL_BONUS = min(Skill/4, 25)%      # 技能每4点贡献1%，上限25%
TALENT_BONUS = sum(天赋加成, 15)%     # 天赋上限15%
PERSONALITY_BONUS = 人格匹配度计算   # 上限10%
ERA_MODIFIER = 时代顺风逆风         # 范围-20% ~ +20%
RANDOM = 随机扰动                   # 范围-15% ~ +15%

FINAL_PROB = clamp(BASE + SKILL_BONUS + TALENT_BONUS + 
                   PERSONALITY_BONUS + ERA_MODIFIER + RANDOM, 5%, 95%)

骰子结果决定剧情走向，但不直接告知玩家概率数值。
```

### 4.5 天赋系统

| 天赋名称 | 触发条件 | 效果 |
|---------|---------|------|
| 文理双通 | 数学≥85且语文≥85 | 理工+管理交叉路径额外+15%成功率 |
| 商业嗅觉 | E型兴趣+财富目标 | 商业决策+20%，识别市场机会 |
| 工程直觉 | R型兴趣+理化≥85 | 技术岗位晋升速度+30% |
| 系统整合力 | 经历2次以上行业跨越 | 跨界整合项目成功率+25% |
| 社交资本 | S型兴趣+Reputation≥70 | 人脉转化机会额外触发 |
| 风险控制 | A型认知+连续3次稳健选择 | 创业失败损失减半 |
| 长期主义 | Vision≥80持续5轮 | 5年后所有投资收益×1.3 |
| 商业翻译力 | 技术背景+商务经历≥5年 | 管理层影响力+20% |

---

## 五、前端产品规格

### 5.1 技术栈推荐

```
前端框架：Next.js 14 + TypeScript
UI组件库：Shadcn/UI + Tailwind CSS
状态管理：Zustand
数据库：Supabase（PostgreSQL + Auth + Storage）
AI接口：Anthropic Claude API（claude-3-5-sonnet）
文档生成：docx.js（前端）/ python-docx（后端）
认证：Supabase Auth（支持微信/Google/邮箱）
支付：Stripe（国际）/ 微信支付+支付宝（国内）
部署：Vercel / 阿里云
```

### 5.2 页面结构

```
/                           # 落地页（产品介绍+注册引导）
/auth                       # 登录/注册
/dashboard                  # 用户控制台（存档列表）
/game/[gameId]              # 游戏主界面
/game/[gameId]/audit        # 终局审计报告
/game/[gameId]/parallel     # 平行人生对比
/profile                    # 用户设置
/pricing                    # 定价页
/admin                      # 管理后台（用户数据）
```

### 5.3 游戏主界面布局

```
┌─────────────────────────────────────────────────────┐
│  顶栏：玩家名 · 年份 · 存档状态 · 设置              │
├──────────────────────────┬──────────────────────────┤
│                          │  属性面板                │
│   AI 叙事区域            │  ├ 六维属性条            │
│   （剧情 + 决策选项）    │  ├ 人格矩阵              │
│                          │  └ 家庭状态              │
│                          ├──────────────────────────┤
│                          │  世界快讯                │
│                          ├──────────────────────────┤
│                          │  决策历史（最近5条）     │
├──────────────────────────┴──────────────────────────┤
│  输入栏：选择A/B/C 或 自定义输入                    │
└─────────────────────────────────────────────────────┘
```

### 5.4 关键UI组件规格

**属性面板组件**
- 六维属性用进度条展示，颜色编码：
  - 70-100：绿色（健康）
  - 40-69：橙色（警告）
  - 0-39：红色（危险）
- 每轮变化时显示+/-动画

**决策选项组件**
- A/B/C/D四个选项卡片
- 每卡片显示：选项名、风险等级（低/中/高/极高）、一句话描述
- 风险等级用颜色标识
- D选项展开文本输入框

**世界快讯组件**
- 股票行情风格滚动展示历史快讯
- 当前轮次快讯高亮显示

**终局报告页**
- 人生时间线可视化（横轴年份，节点为关键决策）
- 最终属性雷达图
- 评级展示（S/A+/A...）
- 一键导出Word/PDF按钮

### 5.5 同步机制实现

```typescript
// 前端SYNC_BLOCK解析器
class SyncBlockParser {
  private observer: MutationObserver;
  private lastProcessedHash: string = '';

  startObserving(targetEl: HTMLElement, onSync: (data: SyncData) => void) {
    this.observer = new MutationObserver(() => {
      const content = targetEl.textContent || '';
      const hash = this.hashString(content.slice(-500));
      if (hash === this.lastProcessedHash) return;
      
      const blocks = content.match(/---SYNC_BLOCK_START---([\s\S]*?)---SYNC_BLOCK_END---/g);
      if (!blocks) return;
      
      const latest = blocks[blocks.length - 1];
      const jsonStr = latest
        .replace('---SYNC_BLOCK_START---', '')
        .replace('---SYNC_BLOCK_END---', '')
        .trim();
      
      try {
        const data = JSON.parse(jsonStr);
        this.lastProcessedHash = hash;
        onSync(data);
      } catch (e) {
        console.warn('SYNC_BLOCK parse error:', e);
      }
    });

    this.observer.observe(targetEl, { childList: true, subtree: true });
  }

  stop() { this.observer?.disconnect(); }
  
  private hashString(s: string): string {
    return s.length + '|' + s.charCodeAt(0) + s.charCodeAt(s.length - 1);
  }
}
```

---

## 六、后端技术规格

### 6.1 数据库表结构（Supabase PostgreSQL）

```sql
-- 用户表（由Supabase Auth管理）
-- auth.users

-- 游戏档案表
CREATE TABLE game_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  player_name TEXT NOT NULL,
  birth_year INTEGER NOT NULL CHECK (birth_year BETWEEN 1950 AND 2005),
  note TEXT,
  status TEXT DEFAULT 'active' CHECK (status IN ('active','completed','paused')),
  dna JSONB NOT NULL,
  talents JSONB DEFAULT '[]',
  current_year INTEGER,
  current_age INTEGER,
  location TEXT,
  career TEXT,
  attributes JSONB NOT NULL DEFAULT '{"energy":78,"wealth":18,"health":88,"skill":40,"reputation":10,"happiness":58}',
  personality JSONB NOT NULL DEFAULT '{"risk":32,"discipline":68,"vision":54,"emotion":62}',
  family JSONB DEFAULT '{"marriage":"single","spouse":null,"children":[]}',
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

CREATE POLICY "用户只能访问自己的档案" ON game_profiles
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "用户只能访问自己游戏的决策" ON decisions
  FOR ALL USING (
    EXISTS (SELECT 1 FROM game_profiles WHERE id = game_id AND user_id = auth.uid())
  );
```

### 6.2 API 路由规格

```
POST   /api/game/create          # 创建新游戏
GET    /api/game/:id             # 获取游戏状态
PATCH  /api/game/:id             # 更新游戏状态（同步SYNC数据）
DELETE /api/game/:id             # 删除游戏

POST   /api/game/:id/chat        # 发送消息（核心AI接口）
GET    /api/game/:id/decisions   # 获取决策历史

POST   /api/game/:id/export/word # 生成Word报告
POST   /api/game/:id/export/pdf  # 生成PDF报告

GET    /api/user/profile         # 用户信息
GET    /api/user/subscription    # 订阅状态
POST   /api/billing/checkout     # 创建支付会话
POST   /api/billing/webhook      # Stripe Webhook
```

### 6.3 Claude API 调用规格

```typescript
// 核心AI调用函数
async function callGameAI(gameId: string, userMessage: string, conversationHistory: Message[]) {
  const game = await getGame(gameId);
  
  const systemPrompt = MYLIFE_SYSTEM_PROMPT
    .replace('{{GAME_ID}}', gameId)
    .replace('{{PLAYER_NAME}}', game.playerName)
    .replace('{{BIRTH_YEAR}}', game.birthYear.toString());

  const messages = [
    ...conversationHistory.slice(-20), // 保留最近20轮上下文
    { role: 'user', content: userMessage }
  ];

  const response = await anthropic.messages.create({
    model: 'claude-sonnet-4-5',
    max_tokens: 2000,
    system: systemPrompt,
    messages: messages,
  });

  // 解析SYNC_BLOCK并更新数据库
  const content = response.content[0].text;
  const syncData = extractSyncBlock(content);
  if (syncData) {
    await updateGameState(gameId, syncData);
  }

  return { content, syncData };
}

function extractSyncBlock(text: string): SyncData | null {
  const match = text.match(/---SYNC_BLOCK_START---([\s\S]*?)---SYNC_BLOCK_END---/);
  if (!match) return null;
  try {
    return JSON.parse(match[1].trim());
  } catch {
    return null;
  }
}
```

---

## 七、商业化方案

### 7.1 定价策略

| 套餐 | 价格 | 游戏数量 | 主要功能 |
|-----|------|---------|---------|
| 免费体验 | ¥0 | 1局（限20轮） | 基础游戏 |
| 标准版 | ¥29/月 | 3局同时 | 全流程+Word导出 |
| 专业版 | ¥59/月 | 10局 | 平行人生+PDF报告+优先响应 |
| 家庭版 | ¥89/月 | 5账号×3局 | 适合亲子规划 |
| 终身版 | ¥299一次性 | 无限 | 所有功能永久 |

### 7.2 增值服务

- **专业报告**：¥39/份，人工审核+AI报告，3工作日出
- **一对一咨询**：¥299/小时，基于游戏报告的真实职业规划咨询
- **企业定制**：团建/培训场景，¥5000起/次
- **API授权**：B端接入，按调用量计费

### 7.3 获客策略

- 高考季（5-6月）：志愿填报场景集中推广
- 职场转型社群：35+职业经理人群体
- 亲子规划内容：家长教育焦虑场景
- KOL/UP主合作：人生模拟类内容创作者

### 7.4 关键指标（KPI）

| 指标 | 目标（上线6个月）|
|-----|----------------|
| 注册用户 | 10,000 |
| 付费转化率 | 8% |
| 月活留存（30天）| 35% |
| ARPU | ¥45/月 |
| NPS | ≥50 |

---

## 八、开发路线图

### Phase 1：MVP（6-8周）

```
Week 1-2：
  ✓ Supabase项目初始化 + 数据库建表
  ✓ Claude API接入 + System Prompt集成
  ✓ 基础游戏流程：创建→对话→存档

Week 3-4：
  ✓ 游戏主界面UI（属性面板、决策选项、叙事区域）
  ✓ SYNC_BLOCK自动解析与数据库同步
  ✓ 用户认证（邮箱注册）

Week 5-6：
  ✓ Word报告导出（docx.js）
  ✓ 历史存档管理
  ✓ 基础支付（Stripe）

Week 7-8：
  ✓ 内测 + Bug修复
  ✓ 性能优化（流式响应）
  ✓ 正式上线
```

### Phase 2：增长（3个月）

```
Month 2：
  - 平行人生对比功能
  - 微信登录
  - 移动端适配优化
  - 人生时间线可视化

Month 3：
  - PDF报告导出
  - 企业版功能
  - 推荐返佣系统
  - 内容社区（分享终局报告）

Month 4：
  - 国际化（英文版）
  - 多语言时代背景（支持日本/美国/欧洲出生年份）
  - API开放给第三方开发者
```

### Phase 3：商业化深化（6个月+）

```
- 一对一咨询系统（连接真实职业规划师）
- 企业定制版（HR工具、团建场景）
- 用户内容生成（分享人生故事）
- 数据分析产品（匿名聚合，洞察不同时代人生路径规律）
- 出版联动（《人生选择》书籍）
```

---

## 附录A：给Claude Code的一句话总结

```
请基于以上PRD，使用Next.js 14 + TypeScript + Supabase + Claude API，
构建My Life v4.3人生模拟游戏的完整Web应用。
核心功能：玩家DNA档案创建、AI驱动多轮对话游戏、SYNC_BLOCK自动状态同步、
Word报告导出、用户认证与订阅管理。
System Prompt在第二章，数据库Schema在第六章，直接可用。
```

## 附录B：快速启动检查清单

```
□ Anthropic API Key 配置完毕
□ Supabase项目创建，数据库表已建
□ 环境变量配置：ANTHROPIC_API_KEY / SUPABASE_URL / SUPABASE_ANON_KEY
□ System Prompt已复制至代码
□ SYNC_BLOCK解析器已集成
□ Word导出库（docx.js 8.5.0）已引入
□ Stripe支付已配置（可选，MVP可跳过）
□ 域名与SSL证书已配置
□ 错误监控（Sentry）已接入
□ 内测用户邀请码机制已启用
```

---

*文档版本 v4.3.0 | 最后更新：2026年3月 | My Life Team*
*本文档为完整商业化规格文档，可直接提供给Claude Code或工程团队执行。*
