import { NextRequest, NextResponse } from 'next/server';
import { GameDB } from '@/supabase-client';
import { AppError, handleApiError } from '@/lib/error-handler';

interface RouteParams {
  params: Promise<{ id: string }>;
}

// 获取游戏详情
export async function GET(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    const { id: gameId } = await params;

    // 验证用户身份
    const user = await GameDB.getCurrentUser();
    if (!user) {
      throw AppError.unauthorized();
    }

    // 获取游戏
    const game = await GameDB.getGame(gameId);
    if (!game) {
      throw AppError.notFound('游戏不存在');
    }

    // 验证游戏所有权
    if (game.user_id !== user.id) {
      throw AppError.forbidden('无权访问此游戏');
    }

    // 获取决策历史
    const decisions = await GameDB.getDecisions(gameId, 20);
    
    // 获取对话历史
    const conversations = await GameDB.getConversations(gameId, 20);

    // 格式化响应数据
    const gameData = {
      id: game.id,
      playerName: game.player_name,
      birthYear: game.birth_year,
      note: game.note,
      status: game.status,
      dna: game.dna,
      talents: game.talents,
      currentYear: game.current_year,
      currentAge: game.current_age,
      location: game.location,
      career: game.career,
      attributes: game.attributes,
      personality: game.personality,
      family: game.family,
      finalReport: game.final_report,
      createdAt: game.created_at,
      updatedAt: game.updated_at,
      decisions,
      conversations: conversations.map(conv => ({
        role: conv.role,
        content: conv.content,
        createdAt: conv.created_at,
      })),
    };

    return NextResponse.json({
      success: true,
      game: gameData,
    });
  } catch (error) {
    return handleApiError(error, 'GET /api/game/[id]');
  }
}

// 更新游戏
export async function PATCH(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    const { id: gameId } = await params;

    // 验证用户身份
    const user = await GameDB.getCurrentUser();
    if (!user) {
      throw AppError.unauthorized();
    }

    // 获取游戏并验证所有权
    const game = await GameDB.getGame(gameId);
    if (!game) {
      throw AppError.notFound('游戏不存在');
    }

    if (game.user_id !== user.id) {
      throw AppError.forbidden('无权修改此游戏');
    }

    const body = await request.json();
    const { note, status } = body;

    const updates: Record<string, unknown> = {};

    if (note !== undefined) {
      updates.note = note;
    }

    if (status && ['active', 'paused', 'completed'].includes(status)) {
      updates.status = status;
    }

    if (Object.keys(updates).length === 0) {
      throw AppError.validation('没有有效的更新字段');
    }

    const updatedGame = await GameDB.updateGame(gameId, updates);

    return NextResponse.json({
      success: true,
      message: '游戏更新成功',
      game: {
        id: updatedGame.id,
        playerName: updatedGame.player_name,
        status: updatedGame.status,
        note: updatedGame.note,
        updatedAt: updatedGame.updated_at,
      },
    });
  } catch (error) {
    return handleApiError(error, 'PATCH /api/game/[id]');
  }
}

// 删除游戏
export async function DELETE(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    const { id: gameId } = await params;

    // 验证用户身份
    const user = await GameDB.getCurrentUser();
    if (!user) {
      throw AppError.unauthorized();
    }

    // 验证游戏所有权
    const game = await GameDB.getGame(gameId);
    if (!game) {
      throw AppError.notFound('游戏不存在');
    }

    if (game.user_id !== user.id) {
      throw AppError.forbidden('无权删除此游戏');
    }

    // Mark game as deleted (RLS + cascade handles related records)
    await GameDB.updateGame(gameId, {
      status: 'deleted',
      updated_at: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      message: '游戏删除成功',
    });
  } catch (error) {
    return handleApiError(error, 'DELETE /api/game/[id]');
  }
}