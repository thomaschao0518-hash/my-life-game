import { Game } from '@/types';

interface GameAttributesProps {
  game: Game;
}

interface Attribute {
  key: string;
  label: string;
  value: number;
  max: number;
  color: string;
  icon: React.ReactNode;
  description: string;
  trend?: 'up' | 'down' | 'stable';
}

export default function GameAttributes({ game }: GameAttributesProps) {
  const attributes: Attribute[] = [
    {
      key: 'health',
      label: '健康',
      value: game.game_state.attributes?.health || 50,
      max: 100,
      color: 'bg-green-500',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      description: '身体健康状况，影响生命长度和活动能力',
      trend: game.game_state.attributes?.health_trend || 'stable'
    },
    {
      key: 'energy',
      label: '精力',
      value: game.game_state.attributes?.energy || 60,
      max: 100,
      color: 'bg-amber-500',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      description: '日常活动能量，影响学习和工作效率',
      trend: game.game_state.attributes?.energy_trend || 'stable'
    },
    {
      key: 'knowledge',
      label: '学识',
      value: game.game_state.attributes?.knowledge || 40,
      max: 100,
      color: 'bg-blue-500',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      description: '知识水平和学习能力，影响职业发展',
      trend: game.game_state.attributes?.knowledge_trend || 'stable'
    },
    {
      key: 'social',
      label: '社交',
      value: game.game_state.attributes?.social || 55,
      max: 100,
      color: 'bg-purple-500',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13 0h-6" />
        </svg>
      ),
      description: '人际关系网络和社交能力，影响机会获取',
      trend: game.game_state.attributes?.social_trend || 'stable'
    },
    {
      key: 'wealth',
      label: '财富',
      value: game.game_state.attributes?.wealth || 30,
      max: 100,
      color: 'bg-yellow-500',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      description: '经济状况和资产积累，影响生活品质',
      trend: game.game_state.attributes?.wealth_trend || 'stable'
    },
    {
      key: 'happiness',
      label: '幸福',
      value: game.game_state.attributes?.happiness || 65,
      max: 100,
      color: 'bg-pink-500',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      description: '心理满意度和生活幸福感',
      trend: game.game_state.attributes?.happiness_trend || 'stable'
    }
  ];

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return (
          <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        );
      case 'down':
        return (
          <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        );
      default:
        return (
          <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
          </svg>
        );
    }
  };

  const getHealthLevel = (value: number) => {
    if (value >= 80) return { text: '优秀', color: 'text-green-600 dark:text-green-400' };
    if (value >= 60) return { text: '良好', color: 'text-blue-600 dark:text-blue-400' };
    if (value >= 40) return { text: '一般', color: 'text-yellow-600 dark:text-yellow-400' };
    if (value >= 20) return { text: '较差', color: 'text-orange-600 dark:text-orange-400' };
    return { text: '危险', color: 'text-red-600 dark:text-red-400' };
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
          人物属性
        </h2>
        <div className="text-sm text-slate-500 dark:text-slate-400">
          当前年龄: {game.game_state.current_age || 1}岁
        </div>
      </div>

      <div className="space-y-4">
        {attributes.map((attr) => {
          const healthLevel = getHealthLevel(attr.value);
          const percentage = (attr.value / attr.max) * 100;
          
          return (
            <div key={attr.key} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className={`p-1 rounded-md ${attr.color.replace('bg-', 'bg-').replace('500', '100')} ${attr.color.replace('bg-', 'text-')} dark:opacity-80`}>
                    {attr.icon}
                  </div>
                  <div>
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      {attr.label}
                    </span>
                    <div className="flex items-center space-x-1">
                      <span className={`text-xs font-semibold ${healthLevel.color}`}>
                        {healthLevel.text}
                      </span>
                      {attr.trend && (
                        <div className="flex items-center">
                          {getTrendIcon(attr.trend)}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-bold text-slate-800 dark:text-slate-200">
                    {attr.value}
                  </span>
                  <span className="text-sm text-slate-500 dark:text-slate-400">/100</span>
                </div>
              </div>

              {/* 进度条 */}
              <div className="relative h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                <div
                  className={`absolute top-0 left-0 h-full ${attr.color} rounded-full transition-all duration-500`}
                  style={{ width: `${percentage}%` }}
                ></div>
                
                {/* 标记点 */}
                <div className="absolute top-0 left-1/4 h-full w-0.5 bg-slate-300 dark:bg-slate-600"></div>
                <div className="absolute top-0 left-1/2 h-full w-0.5 bg-slate-300 dark:bg-slate-600"></div>
                <div className="absolute top-0 left-3/4 h-full w-0.5 bg-slate-300 dark:bg-slate-600"></div>
              </div>

              {/* 刻度标签 */}
              <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 px-1">
                <span>0</span>
                <span>25</span>
                <span>50</span>
                <span>75</span>
                <span>100</span>
              </div>

              {/* 属性描述 */}
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {attr.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* 属性摘要 */}
      <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-700">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
            综合属性评分
          </span>
          <span className="text-lg font-bold text-slate-800 dark:text-slate-200">
            {Math.round(attributes.reduce((sum, attr) => sum + attr.value, 0) / attributes.length)}
            <span className="text-sm font-normal text-slate-500 dark:text-slate-400">/100</span>
          </span>
        </div>
        
        <div className="mt-2 grid grid-cols-2 gap-2">
          <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded">
            <div className="text-xs text-slate-500 dark:text-slate-400">最强属性</div>
            <div className="font-medium text-slate-700 dark:text-slate-300">
              {attributes.reduce((max, attr) => attr.value > max.value ? attr : max, attributes[0]).label}
            </div>
          </div>
          <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded">
            <div className="text-xs text-slate-500 dark:text-slate-400">最弱属性</div>
            <div className="font-medium text-slate-700 dark:text-slate-300">
              {attributes.reduce((min, attr) => attr.value < min.value ? attr : min, attributes[0]).label}
            </div>
          </div>
        </div>
      </div>

      {/* 建议 */}
      <div className="mt-4 p-3 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg">
        <div className="flex items-start space-x-2">
          <svg className="w-5 h-5 text-blue-500 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          <div className="text-sm text-blue-800 dark:text-blue-200">
            <span className="font-medium">AI建议:</span> 建议关注{attributes.reduce((min, attr) => attr.value < min.value ? attr : min, attributes[0]).label}的提升，
            这会为你带来更多的人生机会。
          </div>
        </div>
      </div>
    </div>
  );
}