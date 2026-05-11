import { Game } from '@/types';

interface GameHeaderProps {
  game: Game;
}

export default function GameHeader({ game }: GameHeaderProps) {
  const calculateProgress = () => {
    const currentAge = game.game_state.current_age || 1;
    const targetAge = game.game_state.target_age || 100;
    return Math.min(Math.round((currentAge / targetAge) * 100), 100);
  };
  
  const progress = calculateProgress();
  const progressColor = progress < 30 ? 'bg-red-500' : 
                       progress < 60 ? 'bg-yellow-500' : 
                       progress < 90 ? 'bg-blue-500' : 'bg-green-500';

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* 游戏标题和基本信息 */}
        <div className="flex items-center space-x-4">
          <div className="relative">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white text-2xl font-bold">M</span>
            </div>
            <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
          
          <div>
            <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-200">
              {game.player_name}的人生模拟
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">
              DNA档案ID: {game.dna_profile_id} • 创建于: {new Date(game.created_at).toLocaleDateString('zh-CN')}
            </p>
            <div className="flex items-center space-x-4 mt-2">
              <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm rounded-full">
                {game.game_state.game_difficulty}
              </span>
              <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded-full">
                {game.game_state.current_era}时代
              </span>
              <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 text-sm rounded-full">
                已进行: {game.game_state.current_round}轮
              </span>
            </div>
          </div>
        </div>
        
        {/* 进度指示器 */}
        <div className="flex flex-col items-end">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-sm text-slate-600 dark:text-slate-400">人生进度</span>
            <span className="text-lg font-bold text-slate-800 dark:text-slate-200">{progress}%</span>
          </div>
          <div className="w-64 h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full ${progressColor} transition-all duration-500`}
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <div className="flex justify-between w-64 mt-1">
            <span className="text-xs text-slate-500 dark:text-slate-400">出生</span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {game.game_state.current_age || 1}岁
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">目标{game.game_state.target_age || 100}岁</span>
          </div>
        </div>
      </div>
      
      {/* 属性摘要 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-600 dark:text-slate-400">健康</span>
            <span className="text-lg font-bold text-slate-800 dark:text-slate-200">
              {game.game_state.attributes?.health || 0}/100
            </span>
          </div>
          <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full mt-2 overflow-hidden">
            <div 
              className="h-full bg-green-500 rounded-full"
              style={{ width: `${game.game_state.attributes?.health || 0}%` }}
            ></div>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-600 dark:text-slate-400">精力</span>
            <span className="text-lg font-bold text-slate-800 dark:text-slate-200">
              {game.game_state.attributes?.energy || 0}/100
            </span>
          </div>
          <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full mt-2 overflow-hidden">
            <div 
              className="h-full bg-amber-500 rounded-full"
              style={{ width: `${game.game_state.attributes?.energy || 0}%` }}
            ></div>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-600 dark:text-slate-400">学识</span>
            <span className="text-lg font-bold text-slate-800 dark:text-slate-200">
              {game.game_state.attributes?.knowledge || 0}/100
            </span>
          </div>
          <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full mt-2 overflow-hidden">
            <div 
              className="h-full bg-emerald-500 rounded-full"
              style={{ width: `${game.game_state.attributes?.knowledge || 0}%` }}
            ></div>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-600 dark:text-slate-400">社交</span>
            <span className="text-lg font-bold text-slate-800 dark:text-slate-200">
              {game.game_state.attributes?.social || 0}/100
            </span>
          </div>
          <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full mt-2 overflow-hidden">
            <div 
              className="h-full bg-purple-500 rounded-full"
              style={{ width: `${game.game_state.attributes?.social || 0}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}