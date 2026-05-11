import { Game } from '@/types';

interface GameWorldProps {
  game: Game;
}

export default function GameWorld({ game }: GameWorldProps) {
  const worldInfo = {
    era: game.game_state.current_era || '现代',
    year: game.game_state.current_year || 1995,
    location: game.game_state.current_location || '北京',
    scene: game.game_state.current_scene || '大学校园',
    weather: '晴朗',
    temperature: '25°C',
    mood: '积极向上'
  };

  const newsItems = [
    {
      id: 1,
      title: '互联网浪潮兴起',
      description: '全球互联网技术快速发展，互联网公司纷纷成立',
      impact: '知识+5，财富机会+20%',
      relevance: 'high'
    },
    {
      id: 2,
      title: '国企改革深化',
      description: '国有企业改革进入关键阶段，部分企业面临转型',
      impact: '社交-5，稳定性-10%',
      relevance: 'medium'
    },
    {
      id: 3,
      title: '高等教育扩招',
      description: '国家扩大高校招生规模，提供更多教育机会',
      impact: '知识机会+15%，竞争压力+10%',
      relevance: 'high'
    }
  ];

  const environmentFeatures = [
    {
      id: 1,
      name: '教育资源',
      value: '丰富',
      description: '所在地区教育资源集中，学习机会多'
    },
    {
      id: 2,
      name: '经济活力',
      value: '中等',
      description: '经济发展处于上升期，机会较多'
    },
    {
      id: 3,
      name: '社交环境',
      value: '良好',
      description: '社交圈子活跃，人际关系网络建设机会多'
    },
    {
      id: 4,
      name: '生活成本',
      value: '适中',
      description: '生活成本相对合理，可支配收入充足'
    }
  ];

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
          世界环境
        </h2>
        <div className="flex items-center space-x-2">
          <span className="px-2 py-1 bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-xs font-medium rounded-full">
            {worldInfo.era}时代
          </span>
          <span className="px-2 py-1 bg-gradient-to-r from-emerald-500 to-green-500 text-white text-xs font-medium rounded-full">
            {worldInfo.year}年
          </span>
        </div>
      </div>

      {/* 环境概览 */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-3 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg">
          <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">当前位置</div>
          <div className="flex items-center">
            <svg className="w-5 h-5 text-blue-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="font-semibold text-slate-800 dark:text-slate-200">{worldInfo.location}</span>
          </div>
          <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">{worldInfo.scene}</div>
        </div>

        <div className="p-3 bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 rounded-lg">
          <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">环境状态</div>
          <div className="flex items-center space-x-3">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-amber-500 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              <span className="font-medium text-slate-800 dark:text-slate-200">{worldInfo.weather}</span>
            </div>
            <div className="flex items-center">
              <svg className="w-5 h-5 text-red-500 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <span className="font-medium text-slate-800 dark:text-slate-200">{worldInfo.temperature}</span>
            </div>
          </div>
          <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">氛围: {worldInfo.mood}</div>
        </div>
      </div>

      {/* 环境特征 */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">环境特征</h3>
        <div className="grid grid-cols-2 gap-2">
          {environmentFeatures.map((feature) => (
            <div key={feature.id} className="p-2 bg-slate-50 dark:bg-slate-800/50 rounded">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-slate-600 dark:text-slate-400">{feature.name}</span>
                <span className={`text-xs font-medium px-1.5 py-0.5 rounded ${
                  feature.value === '丰富' || feature.value === '优秀' 
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300'
                    : feature.value === '良好' || feature.value === '适中'
                    ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
                    : 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300'
                }`}>
                  {feature.value}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 世界新闻 */}
      <div>
        <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">世界快讯</h3>
        <div className="space-y-3">
          {newsItems.map((news) => (
            <div key={news.id} className="p-3 border border-slate-200 dark:border-slate-700 rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-medium text-slate-800 dark:text-slate-200">{news.title}</h4>
                <span className={`px-1.5 py-0.5 text-xs rounded ${
                  news.relevance === 'high' 
                    ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                    : news.relevance === 'medium'
                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300'
                    : 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
                }`}>
                  {news.relevance === 'high' ? '高度相关' : '中度相关'}
                </span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                {news.description}
              </p>
              <div className="flex items-center text-xs text-emerald-600 dark:text-emerald-400">
                <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                <span>{news.impact}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 环境提示 */}
      <div className="mt-4 p-3 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg">
        <div className="flex items-start space-x-2">
          <svg className="w-5 h-5 text-purple-500 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          <div className="text-sm text-purple-800 dark:text-purple-200">
            <span className="font-medium">环境提示:</span> 当前处于{worldInfo.era}时代，{worldInfo.year}年的{worldInfo.location}。
            互联网浪潮带来的技术革命正在改变传统行业格局，把握时机可以创造非凡成就。
          </div>
        </div>
      </div>
    </div>
  );
}