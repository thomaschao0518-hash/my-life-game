-- 为My Life v4.3添加游戏同步事务函数
-- 此迁移应通过Supabase SQL Editor执行

/**
 * 处理游戏SYNC_BLOCK的事务函数
 *
 * 参数：
 *   p_game_id - 游戏ID
 *   p_user_id - 用户ID（用于所有权验证）
 *   p_game_state - 更新后的游戏状态JSON
 *   p_decision_data - 决策记录JSON
 *   p_conversation_data - 对话记录JSON
 *   p_final_report - 终局报告JSON（可选）
 *
 * 返回值：操作结果消息
 *
 * 注意：此函数在事务中执行，确保数据一致性
 */
CREATE OR REPLACE FUNCTION process_game_sync(
  p_game_id UUID,
  p_user_id UUID,
  p_game_state JSONB,
  p_decision_data JSONB,
  p_conversation_data JSONB,
  p_final_report JSONB DEFAULT NULL
) RETURNS JSONB AS $$
DECLARE
  v_game_exists BOOLEAN;
  v_result JSONB;
BEGIN
  -- 验证游戏所有权
  SELECT EXISTS (
    SELECT 1 FROM game_profiles
    WHERE id = p_game_id AND user_id = p_user_id
  ) INTO v_game_exists;

  IF NOT v_game_exists THEN
    RETURN jsonb_build_object(
      'success', false,
      'error', '游戏不存在或无权访问'
    );
  END IF;

  -- 开始事务
  BEGIN
    -- 1. 更新游戏状态
    UPDATE game_profiles
    SET
      current_year = (p_game_state->>'current_year')::INT,
      current_age = (p_game_state->>'current_age')::INT,
      current_era = p_game_state->>'current_era',
      current_round = (p_game_state->>'current_round')::INT,
      current_scene = p_game_state->>'current_scene',
      current_location = p_game_state->>'current_location',
      target_age = (p_game_state->>'target_age')::INT,
      game_difficulty = p_game_state->>'game_difficulty',
      attributes = p_game_state->'attributes',
      attributes_trends = p_game_state->'attributes_trends',
      personality = p_game_state->'personality',
      career = p_game_state->>'career',
      achievements = (p_game_state->>'achievements')::INT,
      major_decisions = (p_game_state->>'major_decisions')::INT,
      events_experienced = (p_game_state->>'events_experienced')::INT,
      chat_history = p_game_state->'chat_history',
      talent_revealed = p_game_state->>'talent_revealed',
      talent_revealed_at = (p_game_state->>'talent_revealed_at')::INT,
      status = COALESCE(p_game_state->>'status', 'active'),
      final_report = p_final_report,
      updated_at = NOW(),
      completed_at = CASE
        WHEN p_final_report IS NOT NULL THEN NOW()
        ELSE completed_at
      END
    WHERE id = p_game_id;

    -- 2. 插入决策记录
    INSERT INTO decisions (
      game_id,
      year,
      age,
      location,
      career,
      choice,
      summary,
      attributes_before,
      attributes_after,
      personality_after,
      family_snapshot,
      world_news,
      talent_revealed,
      created_at
    ) VALUES (
      p_game_id,
      (p_decision_data->>'year')::INT,
      (p_decision_data->>'age')::INT,
      p_decision_data->>'location',
      p_decision_data->>'career',
      p_decision_data->>'choice',
      p_decision_data->>'summary',
      p_decision_data->'attributes_before',
      p_decision_data->'attributes_after',
      p_decision_data->'personality_after',
      p_decision_data->'family_snapshot',
      p_decision_data->>'world_news',
      p_decision_data->>'talent_revealed',
      NOW()
    );

    -- 3. 插入对话记录
    INSERT INTO conversations (
      game_id,
      role,
      content,
      sync_data,
      created_at
    ) VALUES (
      p_game_id,
      p_conversation_data->>'role',
      p_conversation_data->>'content',
      p_conversation_data->'sync_data',
      NOW()
    );

    -- 构建成功响应
    v_result := jsonb_build_object(
      'success', true,
      'message', 'SYNC_BLOCK处理成功',
      'game_updated', true,
      'decision_saved', true,
      'conversation_saved', true,
      'timestamp', NOW()
    );

    -- 如果有终局报告，添加额外信息
    IF p_final_report IS NOT NULL THEN
      v_result := v_result || jsonb_build_object(
        'game_completed', true,
        'final_report_generated', true,
        'grade', p_final_report->>'grade'
      );
    END IF;

    RETURN v_result;

  EXCEPTION WHEN OTHERS THEN
    -- 事务失败，返回错误信息
    RETURN jsonb_build_object(
      'success', false,
      'error', SQLERRM,
      'detail', SQLSTATE
    );
  END;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 为天赋更新添加辅助函数（避免SQL注入）
CREATE OR REPLACE FUNCTION append_game_talent(
  p_game_id UUID,
  p_talent JSONB
) RETURNS JSONB AS $$
DECLARE
  v_current_talents JSONB;
  v_updated_talents JSONB;
BEGIN
  -- 获取当前天赋
  SELECT talents INTO v_current_talents
  FROM game_profiles
  WHERE id = p_game_id;

  -- 确保talents是数组
  IF v_current_talents IS NULL OR v_current_talents = 'null'::JSONB THEN
    v_current_talents = '[]'::JSONB;
  END IF;

  -- 追加新天赋
  v_updated_talents := v_current_talents || jsonb_build_array(p_talent);

  -- 更新数据库
  UPDATE game_profiles
  SET talents = v_updated_talents
  WHERE id = p_game_id;

  RETURN jsonb_build_object(
    'success', true,
    'talents_updated', true,
    'new_talent', p_talent
  );
EXCEPTION WHEN OTHERS THEN
  RETURN jsonb_build_object(
    'success', false,
    'error', SQLERRM
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 回滚游戏同步的函数
CREATE OR REPLACE FUNCTION rollback_game_sync(
  p_game_id UUID,
  p_decision_id UUID,
  p_previous_attributes JSONB,
  p_previous_year INT,
  p_previous_age INT
) RETURNS JSONB AS $$
BEGIN
  -- 更新游戏状态到之前的状态
  UPDATE game_profiles
  SET
    current_year = p_previous_year,
    current_age = p_previous_age,
    attributes = p_previous_attributes,
    updated_at = NOW()
  WHERE id = p_game_id;

  -- 删除决策记录
  DELETE FROM decisions WHERE id = p_decision_id;

  -- 删除对应的对话记录
  DELETE FROM conversations
  WHERE game_id = p_game_id
    AND created_at >= (
      SELECT created_at FROM decisions WHERE id = p_decision_id
    );

  RETURN jsonb_build_object(
    'success', true,
    'message', '回滚成功'
  );
EXCEPTION WHEN OTHERS THEN
  RETURN jsonb_build_object(
    'success', false,
    'error', SQLERRM
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 注释：这些函数需要相应的数据库权限
COMMENT ON FUNCTION process_game_sync IS '处理游戏同步操作的事务函数';
COMMENT ON FUNCTION append_game_talent IS '安全地追加游戏天赋（避免SQL注入）';
COMMENT ON FUNCTION rollback_game_sync IS '回滚游戏同步操作';