'use client';

import { Loader2 } from 'lucide-react';

export default function ReportLoader() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center">
      <div className="text-center">
        <div className="inline-flex items-center justify-center mb-4">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-blue-200 dark:border-blue-800 rounded-full"></div>
            <div className="absolute top-0 left-0 w-20 h-20 border-4 border-blue-500 dark:border-blue-400 rounded-full animate-spin border-t-transparent"></div>
          </div>
        </div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">
          生成终局报告
        </h2>
        <p className="text-slate-600 dark:text-slate-400 mb-6">
          正在分析您的游戏数据，请稍候...
        </p>
        <div className="inline-flex items-center gap-2">
          <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />
          <span className="text-sm text-slate-500 dark:text-slate-400">加载中</span>
        </div>
        
        {/* 进度指示器 */}
        <div className="mt-8 max-w-md mx-auto">
          <div className="flex justify-between mb-2">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">数据处理</span>
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">70%</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5">
            <div className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2.5 rounded-full w-[70%] animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  );
}