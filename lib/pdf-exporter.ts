// My Life v4.3 - PDF导出功能
// 注意：完整PDF导出需要安装额外的库，这里提供基本框架

import type { PlayerProfile, Decision, FinalReport } from '../types';

export class PdfExporter {
  /**
   * 导出终局审计报告为PDF
   */
  static async exportFinalReport(
    profile: PlayerProfile,
    decisions: Decision[],
    finalReport: FinalReport
  ): Promise<void> {
    try {
      // 动态导入jsPDF（避免打包时包含）
      const { jsPDF } = await import('jspdf');
      await import('jspdf-autotable'); // 自动表格插件
      
      // 创建PDF文档
      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });
      
      // 设置中文字体（需要预先加载字体文件）
      // doc.addFont('path/to/chinese-font.ttf', 'ChineseFont', 'normal');
      // doc.setFont('ChineseFont');
      
      // 添加封面
      this.addCoverPage(doc, profile, finalReport);
      
      // 添加目录
      doc.addPage();
      this.addTableOfContents(doc);
      
      // 添加各章节内容
      doc.addPage();
      this.addExecutiveSummary(doc, profile, finalReport);
      
      doc.addPage();
      this.addProfileSection(doc, profile);
      
      doc.addPage();
      this.addLifeTrajectory(doc, decisions);
      
      doc.addPage();
      this.addDecisionAnalysis(doc, decisions);
      
      doc.addPage();
      this.addAttributeDevelopment(doc, profile, decisions);
      
      doc.addPage();
      this.addFinalEvaluation(doc, finalReport);
      
      doc.addPage();
      this.addRecommendations(doc, finalReport);
      
      // 保存PDF
      const fileName = `MyLife_${profile.playerName}_${profile.birthYear}_终局报告.pdf`;
      doc.save(fileName);
      
    } catch (error) {
      console.error('PDF导出失败:', error);
      throw new Error('PDF导出功能暂不可用，请使用Word导出');
    }
  }
  
  /**
   * 添加封面页
   */
  private static addCoverPage(doc: any, profile: PlayerProfile, finalReport: FinalReport): void {
    // 标题
    doc.setFontSize(24);
    doc.setTextColor(0, 0, 0);
    doc.text('人生决策审计报告', 105, 40, { align: 'center' });
    
    // 副标题
    doc.setFontSize(16);
    doc.text('My Life v4.3', 105, 55, { align: 'center' });
    
    // 玩家信息
    doc.setFontSize(12);
    doc.text(`玩家：${profile.playerName}`, 105, 75, { align: 'center' });
    doc.text(`出生年份：${profile.birthYear}`, 105, 85, { align: 'center' });
    doc.text(`游戏跨度：${profile.birthYear + 18} - ${profile.currentYear} (${profile.currentAge}岁)`, 105, 95, { align: 'center' });
    doc.text(`最终评级：${finalReport.grade}`, 105, 105, { align: 'center' });
    
    // 分隔线
    doc.setLineWidth(0.5);
    doc.line(50, 120, 160, 120);
    
    // 生成信息
    doc.setFontSize(10);
    doc.text(`生成时间：${new Date().toLocaleDateString('zh-CN')}`, 105, 130, { align: 'center' });
    doc.text('My Life Team', 105, 140, { align: 'center' });
    
    // 页脚
    doc.setFontSize(8);
    doc.setTextColor(100, 100, 100);
    doc.text('本文档由 My Life v4.3 系统自动生成', 105, 280, { align: 'center' });
  }
  
  /**
   * 添加目录
   */
  private static addTableOfContents(doc: any): void {
    doc.setFontSize(18);
    doc.setTextColor(0, 0, 0);
    doc.text('目录', 20, 30);
    
    doc.setFontSize(12);
    const contents = [
      { title: '1. 执行摘要', page: 3 },
      { title: '2. 个人档案', page: 4 },
      { title: '3. 人生轨迹', page: 5 },
      { title: '4. 关键决策分析', page: 6 },
      { title: '5. 属性发展', page: 7 },
      { title: '6. 终局评价', page: 8 },
      { title: '7. 建议与反思', page: 9 },
    ];
    
    let y = 50;
    contents.forEach(item => {
      doc.text(item.title, 20, y);
      doc.text(`... ${item.page}`, 180, y, { align: 'right' });
      y += 10;
    });
  }
  
  /**
   * 添加执行摘要
   */
  private static addExecutiveSummary(doc: any, profile: PlayerProfile, finalReport: FinalReport): void {
    doc.setFontSize(18);
    doc.text('1. 执行摘要', 20, 30);
    
    doc.setFontSize(12);
    doc.text(finalReport.rating, 20, 50, { maxWidth: 170 });
    
    // 关键指标表格
    const tableData = [
      ['指标', '数值', '评级'],
      ['人生跨度', `${profile.currentAge}岁`, profile.currentAge >= 65 ? '完整' : '提前结束'],
      ['总决策数', finalReport.totalDecisions.toString(), finalReport.totalDecisions >= 20 ? '丰富' : '适中'],
      ['最终幸福感', profile.attributes.happiness.toString(), this.getAttributeRating(profile.attributes.happiness)],
      ['最终财富', profile.attributes.wealth.toString(), this.getAttributeRating(profile.attributes.wealth)],
      ['最终健康', profile.attributes.health.toString(), this.getAttributeRating(profile.attributes.health)],
      ['整体评级', finalReport.grade, this.getGradeDescription(finalReport.grade)],
    ];
    
    (doc as any).autoTable({
      startY: 90,
      head: [tableData[0]],
      body: tableData.slice(1),
      theme: 'striped',
      headStyles: { fillColor: [41, 128, 185] },
      margin: { left: 20, right: 20 },
    });
  }
  
  /**
   * 添加个人档案部分
   */
  private static addProfileSection(doc: any, profile: PlayerProfile): void {
    doc.setFontSize(18);
    doc.text('2. 个人档案', 20, 30);
    
    doc.setFontSize(14);
    doc.text('基础信息', 20, 50);
    
    doc.setFontSize(12);
    doc.text(`姓名：${profile.playerName}`, 30, 65);
    doc.text(`出生年份：${profile.birthYear}`, 30, 75);
    doc.text(`高考成绩：${profile.dna.gaokaoScore}/${profile.dna.gaokaoTotal}`, 30, 85);
    doc.text(`人生目标：${this.getLifeGoalDescription(profile.dna.lifeGoal)}`, 30, 95);
  }
  
  /**
   * 添加人生轨迹部分
   */
  private static addLifeTrajectory(doc: any, decisions: Decision[]): void {
    doc.setFontSize(18);
    doc.text('3. 人生轨迹', 20, 30);
    
    const keyDecisions = decisions.filter((d, i) => i % 3 === 0).slice(0, 10);
    
    let y = 50;
    keyDecisions.forEach(decision => {
      doc.setFontSize(12);
      doc.text(`${decision.year}年 (${decision.age}岁)`, 20, y);
      
      doc.setFontSize(10);
      doc.text(`决策：${decision.choice.substring(0, 50)}${decision.choice.length > 50 ? '...' : ''}`, 30, y + 8, { maxWidth: 150 });
      
      if (decision.summary) {
        doc.text(`影响：${decision.summary.substring(0, 60)}${decision.summary.length > 60 ? '...' : ''}`, 30, y + 16, { maxWidth: 150 });
      }
      
      y += 30;
      if (y > 250) {
        doc.addPage();
        y = 30;
      }
    });
  }
  
  /**
   * 添加决策分析部分
   */
  private static addDecisionAnalysis(doc: any, decisions: Decision[]): void {
    doc.setFontSize(18);
    doc.text('4. 关键决策分析', 20, 30);
    
    // 这里可以添加更多决策分析内容
    doc.setFontSize(12);
    doc.text(`总决策数：${decisions.length}`, 20, 50);
    
    const successRate = this.calculateSuccessRate(decisions);
    doc.text(`成功率：${successRate.overall}%`, 20, 60);
  }
  
  /**
   * 添加属性发展部分
   */
  private static addAttributeDevelopment(doc: any, profile: PlayerProfile, decisions: Decision[]): void {
    doc.setFontSize(18);
    doc.text('5. 属性发展', 20, 30);
    
    doc.setFontSize(12);
    doc.text('最终属性值：', 20, 50);
    
    const attributes = profile.attributes;
    let y = 65;
    Object.entries(attributes).forEach(([key, value]) => {
      const name = this.getAttributeName(key);
      doc.text(`${name}：${value} (${this.getAttributeRating(value as number)})`, 30, y);
      y += 10;
    });
  }
  
  /**
   * 添加终局评价部分
   */
  private static addFinalEvaluation(doc: any, finalReport: FinalReport): void {
    doc.setFontSize(18);
    doc.text('6. 终局评价', 20, 30);
    
    doc.setFontSize(16);
    doc.text(`综合评级：${finalReport.grade}`, 20, 50);
    
    doc.setFontSize(12);
    doc.text(finalReport.rating, 20, 70, { maxWidth: 170 });
  }
  
  /**
   * 添加建议与反思部分
   */
  private static addRecommendations(doc: any, finalReport: FinalReport): void {
    doc.setFontSize(18);
    doc.text('7. 建议与反思', 20, 30);
    
    doc.setFontSize(12);
    let y = 50;
    finalReport.advice.forEach((advice, index) => {
      doc.text(`${index + 1}. ${advice}`, 20, y, { maxWidth: 170 });
      y += 20;
    });
  }
  
  // 辅助方法（与WordExporter共享）
  private static getAttributeRating(value: number): string {
    if (value >= 80) return '优秀';
    if (value >= 60) return '良好';
    if (value >= 40) return '一般';
    return '待提升';
  }
  
  private static getGradeDescription(grade: string): string {
    const descriptions: Record<string, string> = {
      'S': '卓越人生',
      'A+': '优秀人生',
      'A': '成功人生',
      'A-': '满意人生',
      'B+': '稳定人生',
      'B': '平凡人生',
      'B-': '挑战人生',
      'C': '艰难人生',
    };
    return descriptions[grade] || '未评级';
  }
  
  private static getLifeGoalDescription(goal: string): string {
    const descriptions: Record<string, string> = {
      'A': '权力',
      'B': '财富',
      'C': '自由',
      'D': '创造',
      'E': '安稳',
    };
    return descriptions[goal] || '未知';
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
}