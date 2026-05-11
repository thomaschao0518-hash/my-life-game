import { NextRequest, NextResponse } from 'next/server';
import { GameDB } from '@/supabase-client';
import { ClaudeClient, getClaudeClient } from '@/lib/claude-client';
import { GameEngine } from '@/lib/game-engine';
import SyncBlockParser from '@/lib/sync-block-parser';
import { AppError, handleApiError } from '@/lib/error-handler';
import { checkRateLimit } from '@/lib/rate-limiter';
import type { ChatResponse } from '@/types';

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function POST(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    const { id: gameId } = await params;

    // Verify user authentication
    const user = await GameDB.getCurrentUser();
    if (!user) {
      throw AppError.unauthorized();
    }

    // Rate limit: 20 turns per 60 s per user (allows ~1 turn every 3 s)
    const rl = checkRateLimit(`chat:${user.id}`, 20, 60_000);
    if (!rl.allowed) {
      const retryAfterSec = Math.ceil(rl.retryAfterMs / 1000);
      throw AppError.rateLimited(`请求过于频繁，请 ${retryAfterSec} 秒后重试`);
    }

    // Get game and verify ownership
    const game = await GameDB.getGameWithOwnership(gameId, user.id);
    if (!game) {
      throw AppError.notFound('游戏不存在或无权访问');
    }

    // Check game status
    if (game.status === 'completed') {
      throw AppError.validation('游戏已结束，无法继续');
    }

    // Parse request body
    const body = await request.json();
    const { message, choice, isInitialization } = body;

    if (!message && !choice) {
      throw AppError.validation('需要提供message或choice');
    }

    // Get Claude client
    let claudeClient: ClaudeClient;
    try {
      claudeClient = getClaudeClient();
    } catch {
      throw AppError.serviceUnavailable('AI服务未配置 — 请设置ANTHROPIC_API_KEY环境变量');
    }

    // Save the user's message to conversation history
    const userMessage = choice ? `选择 ${choice}: ${message}` : message;
    await GameDB.saveConversation({
      gameId,
      role: 'user',
      content: userMessage,
      syncData: null,
    });

    let aiResponse: ChatResponse;

    if (isInitialization) {
      // Build a PlayerProfile from the DB row for the initial AI call
      const profile = dbRowToProfile(game);
      aiResponse = await claudeClient.createNewGame(profile, gameId, user.id);
    } else {
      // Continue existing game
      const resolvedMessage = choice
        ? `${message} [选择: ${choice}]`
        : message;
      aiResponse = await claudeClient.continueGame(gameId, user.id, resolvedMessage, choice);
    }

    // Save the AI response to conversation history
    await GameDB.saveConversation({
      gameId,
      role: 'assistant',
      content: aiResponse.content,
      syncData: aiResponse.syncData,
    });

    // Apply game state updates from SYNC_BLOCK if present
    let talentRevealed: string | null = null;
    if (aiResponse.syncData) {
      const syncData = aiResponse.syncData;

      // Check for talent revelation
      if (syncData.talentRevealed) {
        talentRevealed = syncData.talentRevealed;
        const talents = Array.isArray(game.talents) ? [...game.talents] : [];
        const existingIndex = talents.findIndex(
          (t: any) => t.name === syncData.talentRevealed
        );
        if (existingIndex >= 0) {
          talents[existingIndex] = { ...talents[existingIndex], revealed: true, revealedAt: syncData.year };
        } else {
          talents.push({
            name: syncData.talentRevealed,
            description: '游戏中揭示的天赋',
            revealed: true,
            revealedAt: syncData.year,
          });
        }
        await GameDB.updateGame(gameId, { talents });
      }

      // Persist game state
      await GameDB.updateGame(gameId, {
        current_year: syncData.year,
        current_age: syncData.age,
        location: syncData.location,
        career: syncData.career,
        attributes: syncData.attributes,
        personality: syncData.personality,
        family: {
          marriage: syncData.family.marriage,
          spouse: syncData.family.spouse ? { name: syncData.family.spouse, profession: '', city: '', description: '' } : null,
          children: syncData.family.children ? [{ birthYear: syncData.year, gender: 'male' as const, notes: syncData.family.children }] : [],
        },
        status: syncData.finalReport ? 'completed' : 'active',
        final_report: syncData.finalReport ?? undefined,
        updated_at: new Date().toISOString(),
      });

      // Save decision record
      await GameDB.saveDecision({
        gameId,
        year: syncData.year,
        age: syncData.age,
        location: syncData.location,
        career: syncData.career,
        choice: syncData.decision || userMessage,
        summary: syncData.summary,
        attributesBefore: (game.attributes as any) || {},
        attributesAfter: syncData.attributes,
        personalityAfter: syncData.personality,
        familySnapshot: syncData.family,
        worldNews: syncData.worldNews,
        talentRevealed: syncData.talentRevealed,
      });
    }

    // Extract display text (narrative only, no SYNC_BLOCK)
    const displayContent = SyncBlockParser.extractTextContent(aiResponse.content);

    return NextResponse.json({
      success: true,
      message: displayContent || aiResponse.content,
      content: aiResponse.content,
      syncBlocks: aiResponse.syncData,
      syncData: aiResponse.syncData,
      talentRevealed,
      gameCompleted: aiResponse.syncData?.finalReport != null,
    });
  } catch (error) {
    return handleApiError(error, 'POST /api/game/[id]/chat');
  }
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function dbRowToProfile(row: any) {
  return {
    id: row.id,
    user_id: row.user_id,
    playerName: row.player_name,
    birthYear: row.birth_year,
    note: row.note || '',
    createdAt: row.created_at,
    lastUpdated: row.updated_at,
    status: row.status || 'active',
    dna: row.dna || {},
    talents: row.talents || [],
    currentYear: row.current_year || (row.birth_year + 18),
    currentAge: row.current_age || 18,
    location: row.location || '未知',
    career: row.career || '学生',
    attributes: row.attributes || {},
    personality: row.personality || {},
    family: row.family || { marriage: 'single', spouse: null, children: [] },
    finalReport: row.final_report || null,
  };
}
