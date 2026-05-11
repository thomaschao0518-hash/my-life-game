import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { getGameById, updateGameState } from '@/lib/game-db';
import { getCurrentUser } from '@/lib/auth';
import GameHeader from '@/components/game/game-header';
import GameStats from '@/components/game/game-stats';
import GameChat from '@/components/game/game-chat';
import GameOptions from '@/components/game/game-options';
import GameTimeline from '@/components/game/game-timeline';
import GameInventory from '@/components/game/game-inventory';
import GameAttributes from '@/components/game/game-attributes';
import GameWorld from '@/components/game/game-world';
import GameLoader from '@/components/game/game-loader';

interface GamePageProps {
  params: Promise<{ id: string }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function GamePage(props: GamePageProps) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  const { id } = params;
  
  // 获取当前用户
  const user = await getCurrentUser();
  if (!user) {
    redirect('/auth/login');
  }
  
  // 获取游戏数据
  const game = await getGameById(id, user.id);
  if (!game) {
    redirect('/dashboard?error=game_not_found');
  }
  
  // 检查游戏状态
  if (game.status === 'completed') {
    redirect(`/game/${id}/report`);
  }
  
  // 获取初始AI消息（如果还没有开始）
  const isInitialized = game.game_state?.chat_history?.length > 0;
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* 游戏加载器 */}
      <Suspense fallback={<GameLoader />}>
        <div className="container mx-auto px-4 py-6">
          {/* 游戏头部 - 状态栏和基本信息 */}
          <GameHeader game={game} />
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
            {/* 左侧面板 - 属性、物品、时间线 */}
            <div className="lg:col-span-1 space-y-6">
              {/* 游戏状态卡片 */}
              <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-4 border border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                    游戏状态
                  </h2>
                  <div className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 text-sm font-medium rounded-full">
                    {game.game_state.current_age}岁
                  </div>
                </div>
                <GameStats game={game} />
              </div>
              
              {/* 人物属性 */}
              <GameAttributes game={game} />
              
              {/* 物品栏 */}
              <GameInventory game={game} />
              
              {/* 世界快讯时间线 */}
              <GameTimeline game={game} />
            </div>
            
            {/* 中央区域 - AI叙事和对话 */}
            <div className="lg:col-span-2 space-y-6">
              {/* AI叙事区域 */}
              <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-lg">AI</span>
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200">
                          {game.game_state.current_era}时代 - {game.game_state.current_scene}
                        </h2>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          人生模拟进行中 - 第 {game.game_state.current_round} 轮
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm font-medium rounded-full">
                        {game.game_state.game_difficulty}
                      </span>
                      <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 text-sm font-medium rounded-full">
                        AI驱动
                      </span>
                    </div>
                  </div>
                  
                  {/* AI聊天历史 */}
                  <GameChat game={game} isInitialized={isInitialized} />
                </div>
              </div>
              
              {/* 决策选项 */}
              <GameOptions game={game} />
              
              {/* 世界地图/当前环境 */}
              <GameWorld game={game} />
            </div>
          </div>
          
          {/* 底部状态栏 */}
          <div className="mt-6 bg-white dark:bg-slate-800 rounded-xl shadow-lg p-4 border border-slate-200 dark:border-slate-700">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                  <span className="text-sm text-slate-600 dark:text-slate-400">生命值</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                  <span className="text-sm text-slate-600 dark:text-slate-400">精力</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-sm text-slate-600 dark:text-slate-400">学识</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <span className="text-sm text-slate-600 dark:text-slate-400">社交</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <button className="px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
                  保存游戏
                </button>
                <button className="px-4 py-2 bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-800 rounded-lg text-sm font-medium hover:bg-slate-900 dark:hover:bg-slate-300 transition-colors">
                  生成报告
                </button>
                <button className="px-4 py-2 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
                  结束游戏
                </button>
              </div>
            </div>
          </div>
        </div>
      </Suspense>
    </div>
  );
}