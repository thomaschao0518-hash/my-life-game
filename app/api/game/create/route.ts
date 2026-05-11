import { NextRequest, NextResponse } from 'next/server';
import { GameDB } from '@/supabase-client';
import { getClaudeClient } from '@/lib/claude-client';
import { generateTalents, calculateInitialAttributes, calculateInitialPersonality } from '@/ai-system-prompt';
import { AppError, handleApiError, validateRequired, validateRange } from '@/lib/error-handler';

export async function POST(request: NextRequest) {
  try {
    // Verify user authentication
    const user = await GameDB.getCurrentUser();
    if (!user) {
      throw AppError.unauthorized();
    }

    // Check if user can create a new game
    const canCreateResult = await GameDB.canCreateNewGame();
    if (!canCreateResult.canCreate) {
      throw AppError.forbidden(canCreateResult.reason || '无法创建新游戏');
    }

    // Parse request body
    const body = await request.json();
    const { playerName, birthYear, note, dna } = body;

    // Validate required fields
    validateRequired(playerName, '玩家姓名');
    validateRequired(birthYear, '出生年份');
    validateRequired(dna, 'DNA档案');
    validateRange(birthYear, 1950, 2005, '出生年份');

    // Validate DNA
    if (!dna.interests || !Array.isArray(dna.interests) || dna.interests.length !== 2) {
      throw AppError.validation('兴趣方向必须选择2个');
    }
    if (!['A', 'B', 'C', 'D'].includes(dna.cognitiveStyle)) {
      throw AppError.validation('认知风格必须是A、B、C、D之一');
    }

    // Generate initial game data
    const talents = generateTalents(dna);
    const initialAttributes = calculateInitialAttributes(dna);
    const initialPersonality = calculateInitialPersonality(dna);

    // Create game profile in database
    const gameProfile = await GameDB.createGame({
      playerName,
      birthYear,
      note: note || '',
      dna,
      talents,
      currentYear: birthYear + 18,
      currentAge: 18,
      location: '高考考场',
      career: '高考考生',
      attributes: initialAttributes,
      personality: initialPersonality,
      family: {
        marriage: 'single',
        spouse: null,
        children: [],
      },
    });

    // Try AI initialization (non-blocking — game is created regardless)
    let initialResponse = null;
    const apiKey = process.env.ANTHROPIC_API_KEY;

    if (apiKey) {
      try {
        const claudeClient = getClaudeClient();

        const profile = {
          id: gameProfile.id,
          user_id: user.id,
          playerName: gameProfile.player_name,
          birthYear: gameProfile.birth_year,
          note: gameProfile.note || '',
          createdAt: gameProfile.created_at,
          lastUpdated: gameProfile.updated_at,
          status: gameProfile.status || 'active',
          dna: gameProfile.dna,
          talents: gameProfile.talents || [],
          currentYear: gameProfile.current_year || birthYear + 18,
          currentAge: gameProfile.current_age || 18,
          location: gameProfile.location || '高考考场',
          career: gameProfile.career || '高考考生',
          attributes: gameProfile.attributes || initialAttributes,
          personality: gameProfile.personality || initialPersonality,
          family: gameProfile.family || { marriage: 'single', spouse: null, children: [] },
          finalReport: null,
        };

        initialResponse = await claudeClient.createNewGame(
          profile,
          gameProfile.id,
          user.id
        );

        // Save initial AI response
        if (initialResponse) {
          await GameDB.saveConversation({
            gameId: gameProfile.id,
            role: 'assistant',
            content: initialResponse.content,
            syncData: initialResponse.syncData,
          });

          // Apply SYNC data if present
          if (initialResponse.syncData) {
            await GameDB.updateGame(gameProfile.id, {
              current_year: initialResponse.syncData.year,
              current_age: initialResponse.syncData.age,
              location: initialResponse.syncData.location,
              career: initialResponse.syncData.career,
              attributes: initialResponse.syncData.attributes,
              personality: initialResponse.syncData.personality,
            });
          }
        }
      } catch (aiError) {
        console.warn('AI initialization failed, continuing with default state:', aiError);
      }
    }

    return NextResponse.json({
      success: true,
      message: '游戏创建成功',
      game: {
        id: gameProfile.id,
        playerName: gameProfile.player_name,
        birthYear: gameProfile.birth_year,
        note: gameProfile.note,
        status: gameProfile.status,
        dna: gameProfile.dna,
        talents: gameProfile.talents,
        currentYear: gameProfile.current_year,
        currentAge: gameProfile.current_age,
        location: gameProfile.location,
        career: gameProfile.career,
        attributes: gameProfile.attributes,
        personality: gameProfile.personality,
        family: gameProfile.family,
        createdAt: gameProfile.created_at,
        initialResponse: initialResponse
          ? { content: initialResponse.content, hasSyncData: !!initialResponse.syncData }
          : null,
      },
      subscription: canCreateResult,
    });
  } catch (error) {
    return handleApiError(error, 'POST /api/game/create');
  }
}
