'use client';

import { Trophy, Heart, TrendingUp, Users, Building2, DollarSign } from 'lucide-react';
import type { Game } from '@/types';

interface ReportSummaryProps {
  game: Game;
}

export default function ReportSummary({ game }: ReportSummaryProps) {
  // 计算属性平均分
  const attributes = game.attributes || {};
  const attributeValues = Object.values(attributes);
  const averageScore = attributeValues.length > 0 
    ? Math.round(attributeValues.reduce((a, b) => a + b, 0) / attributeValues.length)
    : 50;

  // 获取属性评级
  const getAttributeRating = (value: number) => {
    if (value >= 80) return { label: '优秀', color: 'text-emerald-600 dark:text-emerald-400' };
    if (value >= 60) return { label: '良好', color: 'text-blue-600 dark:text-blue-400' };
    if (value >= 40) return { label: '一般', color: 'text-amber-600 dark:text-amber-400' };
    return { label: '待提升', color: 'text-rose-600 dark:text-rose-400' };
  };

  // 属性统计卡片
  const statCards = [
    {
      icon: Trophy,
      label: '最终评级',
      value: game.final_report?.grade || 'N/A',
      color: 'bg-gradient-to-br from-amber-500 to-yellow-500',
      description: game.final_report?.grade === 'S' ? '卓越' : 
                  game.final_report?.grade?.startsWith('A') ? '优秀' : 
                  game.final_report?.grade?.startsWith('B') ? '良好' : '一般',
    },
    {
      icon: Heart,
      label: '平均属性',
      value: averageScore,
      color: 'bg-gradient-to-br from-emerald-500 to-green-500',
      description: getAttributeRating(averageScore).label,
    },
    {
      icon: TrendingUp,
      label: '人生跨度',
      value: `${game.current_age}岁`,
      color: 'bg-gradient-to-br from-blue-500 to-indigo-500',
      description: game.current_age >= 65 ? '完整' : '提前结束',
    },
    {
      icon: Users,
      label: '家庭状态',
      value: game.family?.children?.length || 0,
      color: 'bg-gradient-to-br from-purple-500 to-pink-500',
      description: game.family?.marriage === 'married' ? '已婚' : '单身',
    },
    {
      icon: Building2,
      label: '最终职业',
      value: game.career ? game.career.split(' ')[0] : '未知',
      color: 'bg-gradient-to-br from-slate-500 to-gray-500',
      description: game.career ? game.career : '待定',
    },
    {
      icon: DollarSign,
      label: '财富等级',
      value: attributes.wealth || 0,
      color: 'bg-gradient-to-br from-amber-500 to-orange-500',
      description: getAttributeRating(attributes.wealth || 0).label,
    },
  ];

  return (
    <div className="space-y-6">
      {/* 属性分数展示 */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {statCards.map((stat, index) => (
          <div 
            key={index} 
            className="bg-white dark:bg-slate-700/50 rounded-xl p-4 border border-slate-200 dark:border-slate-600 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-2">
              <stat.icon className={`w-8 h-8 ${stat.color.replace('bg-gradient-to-br', 'text')}`} />
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {stat.label}
              </span>
            </div>
            <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
              {stat.value}
            </div>
            <div className={`text-sm font-medium ${getAttributeRating(typeof stat.value === 'number' ? stat.value : 0).color}`}>
              {stat.description}
            </div>
          </div>
        ))}
      </div>

      {/* 六维属性雷达图预览 */}
      <div className="mt-6">
        <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-3">
          六维属性平衡
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {Object.entries(attributes).map(([key, value]) => {
            const rating = getAttributeRating(value);
            const attrNames: Record<string, string> = {
              energy: '精力',
              wealth: '财富', 
              health: '健康',
              skill: '技能',
              reputation: '声望',
              happiness: '幸福',
            };
            
            return (
              <div 
                key={key} 
                className="bg-slate-100 dark:bg-slate-700/30 rounded-lg p-3"
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    {attrNames[key] || key}
                  </span>
                  <span className={`text-sm font-bold ${rating.color}`}>
                    {value}
                  </span>
                </div>
                {/* 进度条 */}
                <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-1.5">
                  <div 
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      rating.label === '优秀' ? 'bg-emerald-500' :
                      rating.label === '良好' ? 'bg-blue-500' :
                      rating.label === '一般' ? 'bg-amber-500' : 'bg-rose-500'
                    }`}
                    style={{ width: `${value}%` }}
                  />
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {rating.label}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    0-100
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 属性平衡分析 */}
      <div className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/10 dark:to-indigo-900/10 rounded-xl">
        <h4 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">
          📊 平衡分析
        </h4>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {(() => {
            const values = Object.values(attributes);
            const max = Math.max(...values);
            const min = Math.min(...values);
            const range = max - min;
            
            if (range <= 20) return '属性发展非常均衡，各方面协调良好。';
            if (range <= 40) return '属性发展相对均衡，部分方面有所侧重。';
            if (range <= 60) return '属性发展不够均衡，某些方面明显偏重。';
            return '属性发展严重失衡，需要重新分配关注点。';
          })()}
        </p>
      </div>
    </div>
  );
}