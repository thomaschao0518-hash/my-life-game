import { Game } from '@/types';

interface GameStatsProps {
  game: Game;
}

export default function GameStats({ game }: GameStatsProps) {
  const stats = [
    {
      label: '游戏回合',
      value: game.game_state.current_round || 1,
      max: 100,
      color: 'bg-blue-500',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      label: '重大决策',
      value: game.game_state.major_decisions || 0,
      color: 'bg-purple-500',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      )
    },
    {
      label: '人生成就',
      value: game.game_state.achievements || 0,
      color: 'bg-emerald-500',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      )
    },
    {
      label: '经历事件',
      value: game.game_state.events_experienced || 0,
      color: 'bg-amber-500',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
        </svg>
      )
    }
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {stats.map((stat) => (
        <div key={stat.label} className="space-y-2">
          <div className="flex items-center space-x-2">
            <div className={`p-1 rounded ${stat.color.replace('bg-', 'bg-').replace('500', '100')} ${stat.color.replace('bg-', 'text-')} dark:opacity-80`}>
              {stat.icon}
            </div>
            <span className="text-sm text-slate-600 dark:text-slate-400">
              {stat.label}
            </span>
          </div>
          <div className="text-2xl font-bold text-slate-800 dark:text-slate-200">
            {stat.value}
            {stat.max && (
              <span className="text-sm font-normal text-slate-500 dark:text-slate-400 ml-1">
                /{stat.max}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}