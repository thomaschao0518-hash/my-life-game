// My Life v4.3 - Game Database Operations
// Thin wrapper over supabase-client GameDB for backward compatibility.
// All actual DB logic lives in supabase-client.ts (canonical source).

import { GameDB } from '@/supabase-client';
import type { Game, GameState } from '@/types';

/**
 * Get a game by ID with user ownership verification.
 * Uses game_profiles table (PRD schema).
 */
export async function getGameById(gameId: string, userId: string): Promise<Game | null> {
  try {
    const row = await GameDB.getGameWithOwnership(gameId, userId);
    if (!row) return null;
    return dbRowToGame(row);
  } catch (error) {
    console.error('getGameById error:', error);
    return null;
  }
}

/**
 * Get decisions for a game.
 */
export async function getDecisionsByGameId(gameId: string) {
  try {
    return await GameDB.getDecisions(gameId);
  } catch (error) {
    console.error('getDecisionsByGameId error:', error);
    return [];
  }
}

/**
 * Get the currently authenticated user.
 */
export async function getCurrentUser() {
  return GameDB.getCurrentUser();
}

/**
 * Update game state from a SYNC_BLOCK.
 * Persists attributes, personality, family, and appends to chat_history.
 */
export async function updateGameState(
  gameId: string,
  syncData: Record<string, any>
): Promise<boolean> {
  try {
    const current = await GameDB.getGame(gameId);
    if (!current) return false;

    const chatHistory = current.chat_history ?? [];

    // Append assistant message to chat history
    if (syncData.summary || syncData.content) {
      chatHistory.push({
        role: 'assistant',
        content: syncData.content ?? syncData.summary ?? '',
        timestamp: new Date().toISOString(),
        sync_blocks: syncData,
      });
    }

    const updates: Record<string, any> = {
      current_year: syncData.year ?? current.current_year,
      current_age: syncData.age ?? current.current_age,
      location: syncData.location ?? current.location,
      career: syncData.career ?? current.career,
      chat_history: chatHistory,
      updated_at: new Date().toISOString(),
    };

    // Merge attributes, personality, family if present
    if (syncData.attributes) {
      updates.attributes = { ...(current.attributes ?? {}), ...syncData.attributes };
    }
    if (syncData.personality) {
      updates.personality = { ...(current.personality ?? {}), ...syncData.personality };
    }
    if (syncData.family) {
      updates.family = { ...(current.family ?? {}), ...syncData.family };
    }
    if (syncData.finalReport) {
      updates.final_report = syncData.finalReport;
      updates.status = 'completed';
    }
    if (syncData.talentRevealed) {
      const talents = Array.isArray(current.talents) ? [...current.talents] : [];
      talents.push({
        name: syncData.talentRevealed,
        description: '游戏中揭示的天赋',
        revealed: true,
        revealedAt: syncData.year ?? current.current_year,
      });
      updates.talents = talents;
    }

    await GameDB.updateGame(gameId, updates);
    return true;
  } catch (error) {
    console.error('updateGameState error:', error);
    return false;
  }
}

/**
 * Create a new conversation message (saves to conversations table).
 */
export async function saveChatMessage(
  gameId: string,
  role: 'user' | 'assistant' | 'system',
  content: string,
  syncBlocks?: Record<string, any>
): Promise<boolean> {
  try {
    await GameDB.saveConversation({
      gameId,
      role,
      content,
      syncData: syncBlocks ?? null,
    });
    return true;
  } catch (error) {
    console.error('saveChatMessage error:', error);
    return false;
  }
}

/**
 * Create a new game (delegates to GameDB).
 */
export async function createGame(
  userId: string,
  dnaProfileId: string,
  playerName: string,
  difficulty: string = 'normal'
): Promise<Game | null> {
  try {
    // GameDB.createGame uses the current authenticated user, not an explicit userId.
    // For scenarios where we have the userId explicitly, build the profile manually.
    const row = await GameDB.createGame({
      playerName,
      birthYear: 1990, // placeholder — should come from DNA profile
      note: '',
      dna: {},
      location: '未知',
      career: '学生',
    });
    return dbRowToGame(row);
  } catch (error) {
    console.error('createGame error:', error);
    return null;
  }
}

/**
 * Get all games for the current user.
 */
export async function getUserGames(userId: string): Promise<Game[]> {
  try {
    const rows = await GameDB.getUserGames();
    return rows.map(dbRowToGame);
  } catch (error) {
    console.error('getUserGames error:', error);
    return [];
  }
}

/**
 * Mark a game as completed.
 */
export async function completeGame(gameId: string): Promise<boolean> {
  try {
    await GameDB.updateGame(gameId, {
      status: 'completed',
      updated_at: new Date().toISOString(),
    });
    return true;
  } catch (error) {
    console.error('completeGame error:', error);
    return false;
  }
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Map a raw game_profiles DB row to the Game interface that UI components expect.
 * The PRD schema stores most data as top-level columns; this adapter constructs
 * the nested game_state shape for component compatibility.
 */
function dbRowToGame(row: any): Game {
  const attributes = row.attributes ?? {};
  const personality = row.personality ?? {};
  const family = row.family ?? {};

  return {
    id: row.id,
    user_id: row.user_id,
    dna_profile_id: row.id, // game_profiles IS the profile
    player_name: row.player_name,
    status: row.status ?? 'active',
    difficulty: row.difficulty ?? 'normal',
    created_at: row.created_at,
    updated_at: row.updated_at,
    completed_at: row.completed_at ?? undefined,

    // Computed game_state for component compatibility
    game_state: {
      current_age: row.current_age ?? 18,
      current_year: row.current_year ?? (row.birth_year + 18),
      current_era: row.current_era ?? determineEra(row.current_year ?? row.birth_year + 18),
      current_round: row.current_round ?? 1,
      current_scene: row.current_scene ?? '人生起点',
      current_location: row.location ?? '未知',
      target_age: 100,
      game_difficulty: row.difficulty ?? 'normal',
      attributes: {
        energy: attributes.energy ?? 50,
        wealth: attributes.wealth ?? 50,
        health: attributes.health ?? 50,
        skill: attributes.skill ?? 50,
        reputation: attributes.reputation ?? 50,
        happiness: attributes.happiness ?? 50,
      },
      personality: {
        risk: personality.risk ?? 50,
        discipline: personality.discipline ?? 50,
        vision: personality.vision ?? 50,
        emotion: personality.emotion ?? 50,
      },
      career: row.career ?? '',
      achievements: row.achievements ?? 0,
      major_decisions: row.major_decisions ?? 0,
      events_experienced: row.events_experienced ?? 0,
      talent_revealed: row.talent_revealed ?? null,
      talent_revealed_at: row.talent_revealed_at ?? null,
      chat_history: Array.isArray(row.chat_history) ? row.chat_history : [],
      final_report: row.final_report ?? null,
    },

    // Also expose PRD top-level fields directly for pages that use them
    current_age: row.current_age,
    current_year: row.current_year,
    birth_year: row.birth_year,
    location: row.location,
    career: row.career,
    final_report: row.final_report ?? null,
  } as Game;
}

function determineEra(year: number): string {
  if (year < 1978) return '计划经济时代';
  if (year < 1992) return '改革开放初期';
  if (year < 2001) return '市场经济确立期';
  if (year < 2008) return '加入WTO时期';
  if (year < 2012) return '后金融危机时代';
  if (year < 2018) return '移动互联网时代';
  if (year < 2020) return '中美贸易战时期';
  if (year < 2023) return '后疫情时代';
  return 'AI与数字经济时代';
}
