import { NextRequest, NextResponse } from 'next/server';
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from 'docx';
import { GameDB } from '@/supabase-client';
import { AppError, handleApiError } from '@/lib/error-handler';
import type { Decision, FinalReport, AttributeSet } from '@/types';

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    const { id: gameId } = await params;

    // Verify authentication
    const user = await GameDB.getCurrentUser();
    if (!user) {
      throw AppError.unauthorized();
    }

    // Get game and verify ownership
    const game = await GameDB.getGameWithOwnership(gameId, user.id);
    if (!game) {
      throw AppError.notFound('游戏不存在或无权访问');
    }

    if (game.status !== 'completed' || !game.final_report) {
      throw AppError.validation('游戏尚未完成，无法生成报告');
    }

    const finalReport = game.final_report as FinalReport;
    const decisions = await GameDB.getDecisions(gameId, 200);

    // Build the Word document
    const doc = new Document({
      sections: [{
        children: [
          // Cover
          new Paragraph({ text: '人生决策审计报告', heading: HeadingLevel.TITLE, spacing: { after: 300 } }),
          new Paragraph({ text: 'My Life v4.3', heading: HeadingLevel.SUBTITLE, spacing: { after: 200 } }),
          new Paragraph({ text: `玩家：${game.player_name}`, spacing: { after: 100 } }),
          new Paragraph({ text: `出生年份：${game.birth_year}`, spacing: { after: 100 } }),
          new Paragraph({ text: `游戏跨度：${game.birth_year + 18} — ${game.current_year} (${game.current_age}岁)`, spacing: { after: 100 } }),
          new Paragraph({ text: `最终评级：${finalReport.grade}`, spacing: { after: 300 } }),
          new Paragraph({ text: `生成时间：${new Date().toLocaleDateString('zh-CN')}`, spacing: { after: 400 } }),

          // Rating
          new Paragraph({ text: '1. 终局评价', heading: HeadingLevel.HEADING_1, spacing: { after: 200 } }),
          new Paragraph({ text: finalReport.rating, spacing: { after: 200 } }),

          // Success factors
          new Paragraph({ text: '成功因素', heading: HeadingLevel.HEADING_2, spacing: { after: 100 } }),
          ...finalReport.successFactors.map((f: string) =>
            new Paragraph({ text: `✓ ${f}`, spacing: { after: 50 } })
          ),

          // Failure factors
          new Paragraph({ text: '代价因素', heading: HeadingLevel.HEADING_2, spacing: { after: 100 } }),
          ...finalReport.failureFactors.map((f: string) =>
            new Paragraph({ text: `✗ ${f}`, spacing: { after: 50 } })
          ),

          // Personality eval
          new Paragraph({ text: '人格评价', heading: HeadingLevel.HEADING_2, spacing: { after: 100 } }),
          new Paragraph({ text: finalReport.personalityEval, spacing: { after: 200 } }),

          // Advice
          new Paragraph({ text: '2. 如果重来...', heading: HeadingLevel.HEADING_1, spacing: { after: 200 } }),
          ...finalReport.advice.map((a: string, i: number) =>
            new Paragraph({ text: `${i + 1}. ${a}`, spacing: { after: 80 } })
          ),

          // Final attributes
          new Paragraph({ text: '3. 最终属性', heading: HeadingLevel.HEADING_1, spacing: { after: 100 } }),
          new Paragraph({
            text: `精力:${finalReport.finalAttributes.energy} | 财富:${finalReport.finalAttributes.wealth} | 健康:${finalReport.finalAttributes.health} | 技能:${finalReport.finalAttributes.skill} | 声望:${finalReport.finalAttributes.reputation} | 幸福:${finalReport.finalAttributes.happiness}`,
            spacing: { after: 200 },
          }),

          // Key moments
          new Paragraph({ text: '4. 关键转折点', heading: HeadingLevel.HEADING_1, spacing: { after: 100 } }),
          ...finalReport.keyMoments.map((m: any) =>
            new Paragraph({ text: `• ${m.year}年：${m.event} (${m.impact === 'positive' ? '正面' : m.impact === 'negative' ? '负面' : '中性'})`, spacing: { after: 50 } })
          ),

          // Disclaimer
          new Paragraph({ text: '', spacing: { after: 200 } }),
          new Paragraph({ text: '本报告由 My Life v4.3 AI 人生模拟系统自动生成，仅供参考娱乐，不构成真实人生建议。', style: 'Footnote' }),
        ],
      }],
    });

    // Generate the blob
    const buffer = await Packer.toBuffer(doc);

    // Return as downloadable file
    return new NextResponse(buffer, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'Content-Disposition': `attachment; filename="MyLife_${game.player_name}_${game.birth_year}_终局报告.docx"`,
      },
    });
  } catch (error) {
    return handleApiError(error, 'GET /api/game/[id]/export/word');
  }
}
