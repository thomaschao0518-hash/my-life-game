import { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, WidthType } from 'docx';
import { saveAs } from 'file-saver';
import type { PlayerProfile, Decision, FinalReport } from '../types';

export class WordExporter {
  /**
   * 导出终局审计报告为Word文档
   */
  static async exportFinalReport(
    profile: PlayerProfile,
    decisions: Decision[],
    finalReport: FinalReport
  ): Promise<void> {
    // 创建文档
    const doc = new Document({
      sections: [{
        properties: {},
        children: [
          // 封面页
          this.createCoverPage(profile),
          // 目录
          this.createTableOfContents(),
          // 执行摘要
          this.createExecutiveSummary(profile, finalReport),
          // 个人档案
          this.createProfileSection(profile),
          // 人生轨迹
          this.createLifeTrajectory(decisions),
          // 关键决策分析
          this.createDecisionAnalysis(decisions),
          // 属性发展
          this.createAttributeDevelopment(profile, decisions),
          // 终局评价
          this.createFinalEvaluation(finalReport),
          // 建议与反思
          this.createRecommendations(finalReport),
          // 技术附录
          this.createTechnicalAppendix(profile),
        ],
      }],
    });

    // 生成Word文档
    const blob = await Packer.toBlob(doc);
    
    // 保存文件
    const fileName = `MyLife_${profile.playerName}_${profile.birthYear}_终局报告.docx`;
    saveAs(blob, fileName);
  }

  /**
   * 创建封面页
   */
  private static createCoverPage(profile: PlayerProfile): Paragraph[] {
    return [
      new Paragraph({
        text: '人生决策审计报告',
        heading: HeadingLevel.TITLE,
        spacing: { after: 400 },
      }),
      new Paragraph({
        text: 'My Life v4.3',
        heading: HeadingLevel.SUBTITLE,
        spacing: { after: 300 },
      }),
      new Paragraph({
        text: `玩家：${profile.playerName}`,
        spacing: { after: 100 },
      }),
      new Paragraph({
        text: `出生年份：${profile.birthYear}`,
        spacing: { after: 100 },
      }),
      new Paragraph({
        text: `游戏跨度：${profile.birthYear + 18} - ${profile.currentYear} (${profile.currentAge}岁)`,
        spacing: { after: 100 },
      }),
      new Paragraph({
        text: `最终评级：${this.getGradeEmoji(profile)} ${profile.finalReport?.grade || 'N/A'}`,
        spacing: { after: 300 },
      }),
      new Paragraph({
        text: '---',
        spacing: { after: 200 },
      }),
      new Paragraph({
        text: '生成时间：' + new Date().toLocaleDateString('zh-CN'),
        spacing: { after: 400 },
      }),
      new Paragraph({
        text: 'My Life Team',
        spacing: { after: 600 },
      }),
      new Paragraph({
        text: '本文档由 My Life v4.3 系统自动生成',
        style: 'Footnote',
      }),
    ];
  }

  /**
   * 创建目录
   */
  private static createTableOfContents(): Paragraph[] {
    return [
      new Paragraph({
        text: '目录',
        heading: HeadingLevel.HEADING_1,
        spacing: { after: 200 },
      }),
      new Paragraph({
        children: [
          new TextRun('1. 执行摘要'),
          new TextRun({ text: '\t\t', tab: {} }),
          new TextRun('3'),
        ],
      }),
      new Paragraph({
        children: [
          new TextRun('2. 个人档案'),
          new TextRun({ text: '\t\t', tab: {} }),
          new TextRun('4'),
        ],
      }),
      new Paragraph({
        children: [
          new TextRun('3. 人生轨迹'),
          new TextRun({ text: '\t\t', tab: {} }),
          new TextRun('6'),
        ],
      }),
      new Paragraph({
        children: [
          new TextRun('4. 关键决策分析'),
          new TextRun({ text: '\t\t', tab: {} }),
          new TextRun('8'),
        ],
      }),
      new Paragraph({
        children: [
          new TextRun('5. 属性发展'),
          new TextRun({ text: '\t\t', tab: {} }),
          new TextRun('10'),
        ],
      }),
      new Paragraph({
        children: [
          new TextRun('6. 终局评价'),
          new TextRun({ text: '\t\t', tab: {} }),
          new TextRun('12'),
        ],
      }),
      new Paragraph({
        children: [
          new TextRun('7. 建议与反思'),
          new TextRun({ text: '\t\t', tab: {} }),
          new TextRun('14'),
        ],
      }),
      new Paragraph({
        children: [
          new TextRun('8. 技术附录'),
          new TextRun({ text: '\t\t', tab: {} }),
          new TextRun('16'),
        ],
      }),
      new Paragraph({
        text: '',
        pageBreakBefore: true,
      }),
    ];
  }

  /**
   * 创建执行摘要
   */
  private static createExecutiveSummary(profile: PlayerProfile, finalReport: FinalReport): Paragraph[] {
    return [
      new Paragraph({
        text: '1. 执行摘要',
        heading: HeadingLevel.HEADING_1,
        spacing: { after: 200 },
      }),
      new Paragraph({
        text: finalReport.rating || '无终局评价',
        spacing: { after: 200 },
      }),
      new Paragraph({
        text: '关键指标',
        heading: HeadingLevel.HEADING_2,
        spacing: { after: 100 },
      }),
      this.createSummaryTable(profile, finalReport),
      new Paragraph({
        text: '',
        pageBreakBefore: true,
      }),
    ];
  }

  /**
   * 创建摘要表格
   */
  private static createSummaryTable(profile: PlayerProfile, finalReport: FinalReport): Table {
    return new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph('指标')], width: { size: 30, type: WidthType.PERCENTAGE } }),
            new TableCell({ children: [new Paragraph('数值')], width: { size: 30, type: WidthType.PERCENTAGE } }),
            new TableCell({ children: [new Paragraph('评级')], width: { size: 40, type: WidthType.PERCENTAGE } }),
          ],
        }),
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph('人生跨度')] }),
            new TableCell({ children: [new Paragraph(`${profile.currentAge}岁`)] }),
            new TableCell({ children: [new Paragraph(profile.currentAge >= 65 ? '完整' : '提前结束')] }),
          ],
        }),
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph('总决策数')] }),
            new TableCell({ children: [new Paragraph(finalReport.totalDecisions.toString())] }),
            new TableCell({ children: [new Paragraph(finalReport.totalDecisions >= 20 ? '丰富' : '适中')] }),
          ],
        }),
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph('最终幸福感')] }),
            new TableCell({ children: [new Paragraph(profile.attributes.happiness.toString())] }),
            new TableCell({ children: [new Paragraph(this.getAttributeRating(profile.attributes.happiness))] }),
          ],
        }),
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph('最终财富')] }),
            new TableCell({ children: [new Paragraph(profile.attributes.wealth.toString())] }),
            new TableCell({ children: [new Paragraph(this.getAttributeRating(profile.attributes.wealth))] }),
          ],
        }),
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph('最终健康')] }),
            new TableCell({ children: [new Paragraph(profile.attributes.health.toString())] }),
            new TableCell({ children: [new Paragraph(this.getAttributeRating(profile.attributes.health))] }),
          ],
        }),
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph('整体评级')] }),
            new TableCell({ children: [new Paragraph(finalReport.grade)] }),
            new TableCell({ children: [new Paragraph(this.getGradeDescription(finalReport.grade))] }),
          ],
        }),
      ],
    });
  }

  /**
   * 创建个人档案部分
   */
  private static createProfileSection(profile: PlayerProfile): Paragraph[] {
    return [
      new Paragraph({
        text: '2. 个人档案',
        heading: HeadingLevel.HEADING_1,
        spacing: { after: 200 },
      }),
      new Paragraph({
        text: '基础信息',
        heading: HeadingLevel.HEADING_2,
        spacing: { after: 100 },
      }),
      new Paragraph({
        text: `姓名：${profile.playerName}`,
        spacing: { after: 50 },
      }),
      new Paragraph({
        text: `出生年份：${profile.birthYear}`,
        spacing: { after: 50 },
      }),
      new Paragraph({
        text: `高考成绩：${profile.dna.gaokaoScore}/${profile.dna.gaokaoTotal}`,
        spacing: { after: 50 },
      }),
      new Paragraph({
        text: `人生目标：${this.getLifeGoalDescription(profile.dna.lifeGoal)}`,
        spacing: { after: 100 },
      }),
      new Paragraph({
        text: 'DNA档案',
        heading: HeadingLevel.HEADING_2,
        spacing: { after: 100 },
      }),
      this.createDnaTable(profile.dna),
      new Paragraph({
        text: '最终状态',
        heading: HeadingLevel.HEADING_2,
        spacing: { after: 100 },
      }),
      this.createFinalStatusTable(profile),
      new Paragraph({
        text: '',
        pageBreakBefore: true,
      }),
    ];
  }

  /**
   * 创建DNA表格
   */
  private static createDnaTable(dna: any): Table {
    return new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph('维度')], width: { size: 40, type: WidthType.PERCENTAGE } }),
            new TableCell({ children: [new Paragraph('数值')], width: { size: 60, type: WidthType.PERCENTAGE } }),
          ],
        }),
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph('兴趣方向')] }),
            new TableCell({ children: [new Paragraph(dna.interests.join('、') + this.getInterestDescription(dna.interests))] }),
          ],
        }),
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph('认知风格')] }),
            new TableCell({ children: [new Paragraph(this.getCognitiveStyleDescription(dna.cognitiveStyle))] }),
          ],
        }),
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph('学科能力')] }),
            new TableCell({ children: [new Paragraph(`数学${dna.academics.math}/理化${dna.academics.science}/语文${dna.academics.chinese}/外语${dna.academics.english}/历史政治${dna.academics.history}`)] }),
          ],
        }),
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph('家庭资源')] }),
            new TableCell({ children: [new Paragraph(`财富${dna.familyResources.wealth}/社会关系${dna.familyResources.connections}/教育重视度${dna.familyResources.education}`)] }),
          ],
        }),
      ],
    });
  }

  /**
   * 创建最终状态表格
   */
  private static createFinalStatusTable(profile: PlayerProfile): Table {
    return new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph('项目')], width: { size: 30, type: WidthType.PERCENTAGE } }),
            new TableCell({ children: [new Paragraph('内容')], width: { size: 70, type: WidthType.PERCENTAGE } }),
          ],
        }),
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph('最终职业')] }),
            new TableCell({ children: [new Paragraph(profile.career)] }),
          ],
        }),
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph('最终地点')] }),
            new TableCell({ children: [new Paragraph(profile.location)] }),
          ],
        }),
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph('家庭状态')] }),
            new TableCell({ children: [new Paragraph(this.formatFamilyStatus(profile.family))] }),
          ],
        }),
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph('六维属性')] }),
            new TableCell({ children: [new Paragraph(this.formatAttributes(profile.attributes))] }),
          ],
        }),
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph('人格特征')] }),
            new TableCell({ children: [new Paragraph(this.formatPersonality(profile.personality))] }),
          ],
        }),
      ],
    });
  }

  /**
   * 创建人生轨迹部分
   */
  private static createLifeTrajectory(decisions: Decision[]): Paragraph[] {
    const keyDecisions = decisions.filter((d, i) => i % 3 === 0 || d.summary?.includes('重要')).slice(0, 15);
    
    return [
      new Paragraph({
        text: '3. 人生轨迹',
        heading: HeadingLevel.HEADING_1,
        spacing: { after: 200 },
      }),
      new Paragraph({
        text: '主要人生节点',
        heading: HeadingLevel.HEADING_2,
        spacing: { after: 100 },
      }),
      ...keyDecisions.flatMap((decision, index) => [
        new Paragraph({
          text: `${decision.year}年 (${decision.age}岁)`,
          heading: HeadingLevel.HEADING_3,
          spacing: { after: 50 },
        }),
        new Paragraph({
          text: `决策：${decision.choice}`,
          spacing: { after: 30 },
        }),
        new Paragraph({
          text: `影响：${decision.summary || '无摘要'}`,
          spacing: { after: 50 },
        }),
        index < keyDecisions.length - 1 ? new Paragraph({ text: '↓', alignment: 'center' }) : null,
      ]).filter(Boolean),
      new Paragraph({
        text: '',
        pageBreakBefore: true,
      }),
    ];
  }

  /**
   * 创建决策分析部分
   */
  private static createDecisionAnalysis(decisions: Decision[]): Paragraph[] {
    const decisionTypes = this.analyzeDecisionTypes(decisions);
    const successRate = this.calculateSuccessRate(decisions);
    
    return [
      new Paragraph({
        text: '4. 关键决策分析',
        heading: HeadingLevel.HEADING_1,
        spacing: { after: 200 },
      }),
      new Paragraph({
        text: '决策类型分布',
        heading: HeadingLevel.HEADING_2,
        spacing: { after: 100 },
      }),
      this.createDecisionTypeTable(decisionTypes),
      new Paragraph({
        text: '决策成功率分析',
        heading: HeadingLevel.HEADING_2,
        spacing: { after: 100 },
      }),
      new Paragraph({
        text: `总体成功率：${successRate.overall}%`,
        spacing: { after: 50 },
      }),
      new Paragraph({
        text: `成功决策：${successRate.successCount}次`,
        spacing: { after: 50 },
      }),
      new Paragraph({
        text: `失败决策：${successRate.failureCount}次`,
        spacing: { after: 50 },
      }),
      new Paragraph({
        text: `中性决策：${successRate.neutralCount}次`,
        spacing: { after: 100 },
      }),
      new Paragraph({
        text: '最具影响力决策',
        heading: HeadingLevel.HEADING_2,
        spacing: { after: 100 },
      }),
      ...this.getMostImpactfulDecisions(decisions).map(decision => 
        new Paragraph({
          text: `• ${decision.year}年：${decision.choice} (${decision.impact})`,
          spacing: { after: 30 },
        })
      ),
      new Paragraph({
        text: '',
        pageBreakBefore: true,
      }),
    ];
  }

  /**
   * 创建属性发展部分
   */
  private static createAttributeDevelopment(profile: PlayerProfile, decisions: Decision[]): Paragraph[] {
    const attributeHistory = this.extractAttributeHistory(decisions);
    
    return [
      new Paragraph({
        text: '5. 属性发展',
        heading: HeadingLevel.HEADING_1,
        spacing: { after: 200 },
      }),
      new Paragraph({
        text: '六维属性变化趋势',
        heading: HeadingLevel.HEADING_2,
        spacing: { after: 100 },
      }),
      this.createAttributeTrendTable(attributeHistory),
      new Paragraph({
        text: '最终属性评分',
        heading: HeadingLevel.HEADING_2,
        spacing: { after: 100 },
      }),
      this.createAttributeRatingTable(profile.attributes),
      new Paragraph({
        text: '属性平衡分析',
        heading: HeadingLevel.HEADING_2,
        spacing: { after: 100 },
      }),
      new Paragraph({
        text: this.analyzeAttributeBalance(profile.attributes),
        spacing: { after: 100 },
      }),
      new Paragraph({
        text: '',
        pageBreakBefore: true,
      }),
    ];
  }

  /**
   * 创建终局评价部分
   */
  private static createFinalEvaluation(finalReport: FinalReport): Paragraph[] {
    return [
      new Paragraph({
        text: '6. 终局评价',
        heading: HeadingLevel.HEADING_1,
        spacing: { after: 200 },
      }),
      new Paragraph({
        text: `综合评级：${finalReport.grade} ${this.getGradeEmoji(finalReport.grade)}`,
        heading: HeadingLevel.HEADING_2,
        spacing: { after: 100 },
      }),
      new Paragraph({
        text: finalReport.rating,
        spacing: { after: 100 },
      }),
      new Paragraph({
        text: '成功因素',
        heading: HeadingLevel.HEADING_2,
        spacing: { after: 100 },
      }),
      ...finalReport.successFactors.map(factor => 
        new Paragraph({
          text: `✓ ${factor}`,
          spacing: { after: 30 },
        })
      ),
      new Paragraph({
        text: '代价因素',
        heading: HeadingLevel.HEADING_2,
        spacing: { after: 100 },
      }),
      ...finalReport.failureFactors.map(factor => 
        new Paragraph({
          text: `✗ ${factor}`,
          spacing: { after: 30 },
        })
      ),
      new Paragraph({
        text: '人格评价',
        heading: HeadingLevel.HEADING_2,
        spacing: { after: 100 },
      }),
      new Paragraph({
        text: finalReport.personalityEval,
        spacing: { after: 100 },
      }),
      new Paragraph({
        text: '',
        pageBreakBefore: true,
      }),
    ];
  }

  /**
   * 创建建议与反思部分
   */
  private static createRecommendations(finalReport: FinalReport): Paragraph[] {
    return [
      new Paragraph({
        text: '7. 建议与反思',
        heading: HeadingLevel.HEADING_1,
        spacing: { after: 200 },
      }),
      new Paragraph({
        text: '如果重来，你可以考虑：',
        heading: HeadingLevel.HEADING_2,
        spacing: { after: 100 },
      }),
      ...finalReport.advice.map((advice, index) => 
        new Paragraph({
          text: `${index + 1}. ${advice}`,
          spacing: { after: 50 },
        })
      ),
      new Paragraph({
        text: '反思要点',
        heading: HeadingLevel.HEADING_2,
        spacing: { after: 100 },
      }),
      new Paragraph({
        text: '1. 时代背景的利用：不同时代有不同的机会窗口',
        spacing: { after: 30 },
      }),
      new Paragraph({
        text: '2. 资源分配的平衡：工作、健康、家庭、财富需要平衡',
        spacing: { after: 30 },
      }),
      new Paragraph({
        text: '3. 长期主义思维：重要决策应考虑长期影响',
        spacing: { after: 30 },
      }),
      new Paragraph({
        text: '4. 风险与回报：高风险不一定带来高回报，但完全不冒险可能错失机会',
        spacing: { after: 30 },
      }),
      new Paragraph({
        text: '',
        pageBreakBefore: true,
      }),
    ];
  }

  /**
   * 创建技术附录
   */
  private static createTechnicalAppendix(profile: PlayerProfile): Paragraph[] {
    return [
      new Paragraph({
        text: '8. 技术附录',
        heading: HeadingLevel.HEADING_1,
        spacing: { after: 200 },
      }),
      new Paragraph({
        text: '游戏配置',
        heading: HeadingLevel.HEADING_2,
        spacing: { after: 100 },
      }),
      new Paragraph({
        text: `游戏版本：My Life v4.3`,
        spacing: { after: 30 },
      }),
      new Paragraph({
        text: `生成时间：${new Date().toISOString()}`,
        spacing: { after: 30 },
      }),
      new Paragraph({
        text: `游戏ID：${profile.id}`,
        spacing: { after: 30 },
      }),
      new Paragraph({
        text: `用户ID：${profile.user_id}`,
        spacing: { after: 100 },
      }),
      new Paragraph({
        text: '数据说明',
        heading: HeadingLevel.HEADING_2,
        spacing: { after: 100 },
      }),
      new Paragraph({
        text: '• 所有数据基于AI人生模拟引擎生成',
        spacing: { after: 30 },
      }),
      new Paragraph({
        text: '• 属性值范围：0-100，越高越好',
        spacing: { after: 30 },
      }),
      new Paragraph({
        text: '• 评级标准：S > A+ > A > A- > B+ > B > B- > C',
        spacing: { after: 30 },
      }),
      new Paragraph({
        text: '• 时代背景严格匹配真实历史年份',
        spacing: { after: 30 },
      }),
      new Paragraph({
        text: '免责声明',
        heading: HeadingLevel.HEADING_2,
        spacing: { after: 100 },
      }),
      new Paragraph({
        text: '本报告为模拟人生游戏结果，仅供参考娱乐。',
        spacing: { after: 30 },
      }),
      new Paragraph({
        text: '不构成真实人生建议，实际决策请结合现实情况。',
        spacing: { after: 30 },
      }),
      new Paragraph({
        text: 'My Life Team 保留所有权利。',
        style: 'Footnote',
      }),
    ];
  }

  // 辅助方法
  private static getGradeEmoji(grade: any): string {
    const emojiMap: Record<string, string> = {
      'S': '🏆',
      'A+': '🌟',
      'A': '⭐',
      'A-': '✨',
      'B+': '👍',
      'B': '👌',
      'B-': '🙂',
      'C': '💡',
    };
    return emojiMap[grade] || '📝';
  }

  private static getAttributeRating(value: number): string {
    if (value >= 80) return '优秀';
    if (value >= 60) return '良好';
    if (value >= 40) return '一般';
    return '待提升';
  }

  private static getGradeDescription(grade: string): string {
    const descriptions: Record<string, string> = {
      'S': '卓越人生，多维度完美平衡',
      'A+': '优秀人生，关键决策成功',
      'A': '成功人生，整体表现良好',
      'A-': '满意人生，略有不足',
      'B+': '稳定人生，基本目标达成',
      'B': '平凡人生，有待提升',
      'B-': '挑战人生，困难较多',
      'C': '艰难人生，需要反思',
    };
    return descriptions[grade] || '未评级';
  }

  private static getLifeGoalDescription(goal: string): string {
    const descriptions: Record<string, string> = {
      'A': '权力（影响力、领导力）',
      'B': '财富（物质积累、财务自由）',
      'C': '自由（时间自由、选择自由）',
      'D': '创造（创新、艺术、发明）',
      'E': '安稳（稳定、安全、平衡）',
    };
    return descriptions[goal] || '未知';
  }

  private static getInterestDescription(interests: string[]): string {
    const descriptions: Record<string, string> = {
      'R': '实践动手',
      'I': '研究探索',
      'A': '艺术创造',
      'S': '社交服务',
      'E': '商业领导',
      'C': '规则执行',
    };
    const translated = interests.map(i => descriptions[i] || i);
    return ` (${translated.join(' + ')})`;
  }

  private static getCognitiveStyleDescription(style: string): string {
    const descriptions: Record<string, string> = {
      'A': '逻辑+稳健',
      'B': '逻辑+冒险',
      'C': '直觉+稳健',
      'D': '直觉+冒险',
    };
    return descriptions[style] || style;
  }

  private static formatFamilyStatus(family: any): string {
    const parts = [];
    if (family.marriage !== 'single') {
      parts.push(`婚姻: ${family.marriage}`);
    }
    if (family.spouse?.name) {
      parts.push(`配偶: ${family.spouse.name}`);
    }
    if (family.children?.length > 0) {
      parts.push(`子女: ${family.children.length}个`);
    }
    return parts.join(' | ') || '单身';
  }

  private static formatAttributes(attributes: any): string {
    return `精力${attributes.energy} | 财富${attributes.wealth} | 健康${attributes.health} | 技能${attributes.skill} | 声望${attributes.reputation} | 幸福${attributes.happiness}`;
  }

  private static formatPersonality(personality: any): string {
    return `风险${personality.risk} | 纪律${personality.discipline} | 远见${personality.vision} | 情感${personality.emotion}`;
  }

  private static analyzeDecisionTypes(decisions: Decision[]): Record<string, number> {
    const types: Record<string, number> = {
      学业: 0,
      职业: 0,
      家庭: 0,
      健康: 0,
      财务: 0,
      社交: 0,
      其他: 0,
    };

    decisions.forEach(decision => {
      const summary = decision.summary?.toLowerCase() || decision.choice.toLowerCase();
      if (summary.includes('学习') || summary.includes('考试') || summary.includes('专业')) types.学业++;
      else if (summary.includes('工作') || summary.includes('职业') || summary.includes('创业')) types.职业++;
      else if (summary.includes('家庭') || summary.includes('婚姻') || summary.includes('子女')) types.家庭++;
      else if (summary.includes('健康') || summary.includes('运动') || summary.includes('休息')) types.健康++;
      else if (summary.includes('投资') || summary.includes('消费') || summary.includes('财务')) types.财务++;
      else if (summary.includes('朋友') || summary.includes('社交') || summary.includes('人脉')) types.社交++;
      else types.其他++;
    });

    return types;
  }

  private static createDecisionTypeTable(types: Record<string, number>): Table {
    const total = Object.values(types).reduce((a, b) => a + b, 0);
    
    return new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph('决策类型')] }),
            new TableCell({ children: [new Paragraph('数量')] }),
            new TableCell({ children: [new Paragraph('占比')] }),
          ],
        }),
        ...Object.entries(types).map(([type, count]) => 
          new TableRow({
            children: [
              new TableCell({ children: [new Paragraph(type)] }),
              new TableCell({ children: [new Paragraph(count.toString())] }),
              new TableCell({ children: [new Paragraph(`${((count / total) * 100).toFixed(1)}%`)] }),
            ],
          })
        ),
      ],
    });
  }

  private static calculateSuccessRate(decisions: Decision[]): any {
    let success = 0;
    let failure = 0;
    let neutral = 0;

    decisions.forEach(decision => {
      const summary = decision.summary?.toLowerCase() || '';
      if (summary.includes('成功') || summary.includes('进展') || summary.includes('提升')) success++;
      else if (summary.includes('失败') || summary.includes('挫折') || summary.includes('下降')) failure++;
      else neutral++;
    });

    const total = decisions.length;
    return {
      overall: total > 0 ? ((success / total) * 100).toFixed(1) : '0',
      successCount: success,
      failureCount: failure,
      neutralCount: neutral,
    };
  }

  private static getMostImpactfulDecisions(decisions: Decision[]): Decision[] {
    // 简单实现：返回最近5个决策
    return decisions.slice(-5).reverse();
  }

  private static extractAttributeHistory(decisions: Decision[]): any[] {
    // 每5个决策或关键时刻提取一次属性快照
    const history = [];
    for (let i = 0; i < decisions.length; i += 5) {
      if (i < decisions.length) {
        const decision = decisions[i];
        history.push({
          year: decision.year,
          age: decision.age,
          attributes: decision.attributesAfter,
        });
      }
    }
    return history.slice(0, 10); // 最多10个点
  }

  private static createAttributeTrendTable(history: any[]): Table {
    return new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph('年份/年龄')] }),
            new TableCell({ children: [new Paragraph('精力')] }),
            new TableCell({ children: [new Paragraph('财富')] }),
            new TableCell({ children: [new Paragraph('健康')] }),
            new TableCell({ children: [new Paragraph('技能')] }),
            new TableCell({ children: [new Paragraph('声望')] }),
            new TableCell({ children: [new Paragraph('幸福')] }),
          ],
        }),
        ...history.map(point => 
          new TableRow({
            children: [
              new TableCell({ children: [new Paragraph(`${point.year}/${point.age}岁`)] }),
              new TableCell({ children: [new Paragraph(point.attributes.energy.toString())] }),
              new TableCell({ children: [new Paragraph(point.attributes.wealth.toString())] }),
              new TableCell({ children: [new Paragraph(point.attributes.health.toString())] }),
              new TableCell({ children: [new Paragraph(point.attributes.skill.toString())] }),
              new TableCell({ children: [new Paragraph(point.attributes.reputation.toString())] }),
              new TableCell({ children: [new Paragraph(point.attributes.happiness.toString())] }),
            ],
          })
        ),
      ],
    });
  }

  private static createAttributeRatingTable(attributes: any): Table {
    return new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph('属性')] }),
            new TableCell({ children: [new Paragraph('数值')] }),
            new TableCell({ children: [new Paragraph('评级')] }),
            new TableCell({ children: [new Paragraph('评语')] }),
          ],
        }),
        ...Object.entries(attributes).map(([key, value]) => {
          const rating = this.getAttributeRating(value as number);
          const comment = this.getAttributeComment(key, value as number);
          return new TableRow({
            children: [
              new TableCell({ children: [new Paragraph(this.getAttributeName(key))] }),
              new TableCell({ children: [new Paragraph(value.toString())] }),
              new TableCell({ children: [new Paragraph(rating)] }),
              new TableCell({ children: [new Paragraph(comment)] }),
            ],
          });
        }),
      ],
    });
  }

  private static getAttributeName(key: string): string {
    const names: Record<string, string> = {
      energy: '精力',
      wealth: '财富',
      health: '健康',
      skill: '技能',
      reputation: '声望',
      happiness: '幸福',
    };
    return names[key] || key;
  }

  private static getAttributeComment(key: string, value: number): string {
    if (value >= 80) {
      const comments: Record<string, string> = {
        energy: '精力充沛，行动力强',
        wealth: '财务自由，生活优渥',
        health: '身体健康，活力十足',
        skill: '技能精湛，专业突出',
        reputation: '德高望重，受人尊敬',
        happiness: '幸福美满，内心充实',
      };
      return comments[key] || '表现优秀';
    } else if (value >= 60) {
      return '表现良好，仍有提升空间';
    } else if (value >= 40) {
      return '表现一般，需要加强';
    } else {
      return '表现不足，亟待改善';
    }
  }

  private static analyzeAttributeBalance(attributes: any): string {
    const values = Object.values(attributes) as number[];
    const max = Math.max(...values);
    const min = Math.min(...values);
    const range = max - min;

    if (range <= 20) {
      return '属性发展非常均衡，各方面协调良好。';
    } else if (range <= 40) {
      return '属性发展相对均衡，部分方面有所侧重。';
    } else if (range <= 60) {
      return '属性发展不够均衡，某些方面明显偏重。';
    } else {
      return '属性发展严重失衡，需要重新分配关注点。';
    }
  }
}