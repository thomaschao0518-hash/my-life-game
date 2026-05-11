import { Game } from '@/types';

interface GameTimelineProps {
  game: Game;
}

interface TimelineEvent {
  id: string;
  type: 'achievement' | 'decision' | 'event' | 'milestone' | 'news';
  title: string;
  description: string;
  timestamp: string;
  icon: React.ReactNode;
  color: string;
  impact?: {
    health?: number;
    energy?: number;
    knowledge?: number;
    social?: number;
    wealth?: number;
  };
  details?: string;
}

export default function GameTimeline({ game }: GameTimelineProps) {
  // 示例时间线事件（实际应从游戏状态中获取）
  const timelineEvents: TimelineEvent[] = [
    {
      id: 'event-1',
      type: 'milestone',
      title: '出生',
      description: '来到这个世界，开始人生旅程',
      timestamp: '1975-01-15',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'bg-blue-500'
    },
    {
      id: 'event-2',
      type: 'achievement',
      title: '考上重点高中',
      description: '以优异成绩考入市重点中学',
      timestamp: '1990-09-01',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path d="M12 14l9-5-9-5-9 5 9 5z" />
          <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
        </svg>
      ),
      color: 'bg-emerald-500',
      impact: { knowledge: +10, social: +5 }
    },
    {
      id: 'event-3',
      type: 'decision',
      title: '选择文科',
      description: '在高二分科时选择文科方向',
      timestamp: '1991-07-15',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
      color: 'bg-purple-500',
      details: '基于RIASEC兴趣测试结果，更适合文科方向'
    },
    {
      id: 'event-4',
      type: 'event',
      title: '父亲工作调动',
      description: '父亲工作调动到省会城市，全家搬迁',
      timestamp: '1992-03-01',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      color: 'bg-amber-500',
      impact: { social: -5, wealth: +5 }
    },
    {
      id: 'event-5',
      type: 'news',
      title: '高考制度改革',
      description: '全国高考实行3+X改革方案',
      timestamp: '1994-01-01',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
        </svg>
      ),
      color: 'bg-red-500',
      details: '高考制度重大改革，影响升学策略'
    },
    {
      id: 'event-6',
      type: 'achievement',
      title: '考上大学',
      description: '成功考入重点大学经济学院',
      timestamp: '1995-09-01',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      color: 'bg-green-500',
      impact: { knowledge: +15, social: +10, wealth: -5 }
    }
  ];

  const getEventTypeLabel = (type: string) => {
    switch (type) {
      case 'achievement': return '成就';
      case 'decision': return '决策';
      case 'event': return '事件';
      case 'milestone': return '里程碑';
      case 'news': return '世界新闻';
      default: return '事件';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getAgeAtEvent = (eventDate: string) => {
    const birthYear = 1975;
    const eventYear = parseInt(eventDate.split('-')[0]);
    return eventYear - birthYear;
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
          人生时间线
        </h2>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-slate-500 dark:text-slate-400">
            已记录{timelineEvents.length}个事件
          </span>
          <span className="px-2 py-1 bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-xs font-medium rounded-full">
            历史回放
          </span>
        </div>
      </div>

      {/* 时间线内容 */}
      <div className="relative pl-8 space-y-6 max-h-[400px] overflow-y-auto pr-2">
        {/* 时间线竖线 */}
        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-emerald-500"></div>
        
        {timelineEvents.map((event, index) => (
          <div key={event.id} className="relative">
            {/* 时间线节点 */}
            <div className={`absolute left-[-32px] top-1 w-8 h-8 rounded-full ${event.color} border-4 border-white dark:border-slate-800 flex items-center justify-center`}>
              <div className="text-white">
                {event.icon}
              </div>
            </div>

            {/* 事件卡片 */}
            <div className={`pl-4 border-l-4 ${
              event.type === 'achievement' ? 'border-emerald-500' :
              event.type === 'decision' ? 'border-purple-500' :
              event.type === 'event' ? 'border-amber-500' :
              event.type === 'milestone' ? 'border-blue-500' : 'border-red-500'
            }`}>
              <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <span className={`px-2 py-0.5 text-xs rounded-full ${
                        event.type === 'achievement' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300' :
                        event.type === 'decision' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300' :
                        event.type === 'event' ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300' :
                        event.type === 'milestone' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300' : 
                        'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                      }`}>
                        {getEventTypeLabel(event.type)}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {getAgeAtEvent(event.timestamp)}岁
                      </span>
                    </div>
                    <h3 className="font-semibold text-slate-800 dark:text-slate-200">
                      {event.title}
                    </h3>
                  </div>
                  <span className="text-sm text-slate-500 dark:text-slate-400">
                    {formatDate(event.timestamp)}
                  </span>
                </div>
                
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                  {event.description}
                </p>

                {/* 影响效果 */}
                {event.impact && (
                  <div className="flex flex-wrap gap-2 mb-3">
                    {Object.entries(event.impact).map(([key, value]) => {
                      if (value === 0) return null;
                      const isPositive = value > 0;
                      return (
                        <div
                          key={key}
                          className={`flex items-center space-x-1 px-2 py-1 rounded ${
                            isPositive
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300'
                              : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                          }`}
                        >
                          <span className="text-xs font-medium">
                            {key === 'health' && '健康'}
                            {key === 'energy' && '精力'}
                            {key === 'knowledge' && '学识'}
                            {key === 'social' && '社交'}
                            {key === 'wealth' && '财富'}
                          </span>
                          <span className="text-xs font-bold">
                            {isPositive ? '+' : ''}{value}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* 详细信息 */}
                {event.details && (
                  <div className="mt-2 p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded">
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {event.details}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 当前时间标记 */}
      <div className="mt-6 p-3 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"></div>
          <div>
            <div className="text-sm font-medium text-slate-800 dark:text-slate-200">
              当前时间: {game.game_state.current_era}时代
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-400">
              年龄 {game.game_state.current_age}岁 • 已进行 {game.game_state.current_round}轮游戏
            </div>
          </div>
        </div>
      </div>

      {/* 时间线控制 */}
      <div className="mt-4 flex items-center justify-between">
        <button className="flex items-center space-x-1 px-3 py-2 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span>上一页</span>
        </button>
        
        <div className="text-xs text-slate-500 dark:text-slate-400">
          显示最近6个事件
        </div>
        
        <button className="flex items-center space-x-1 px-3 py-2 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200">
          <span>下一页</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}