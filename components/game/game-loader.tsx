export default function GameLoader() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="text-center max-w-md mx-auto px-4">
        {/* 加载动画 */}
        <div className="relative mb-8">
          <div className="w-24 h-24 mx-auto">
            <div className="absolute inset-0 border-4 border-transparent border-t-blue-500 border-r-indigo-500 rounded-full animate-spin"></div>
            <div className="absolute inset-4 border-4 border-transparent border-b-emerald-500 border-l-purple-500 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
            <div className="absolute inset-8 border-4 border-transparent border-t-amber-500 border-r-pink-500 rounded-full animate-spin" style={{ animationDuration: '2s' }}></div>
          </div>
          
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xl font-bold">M</span>
            </div>
          </div>
        </div>

        {/* 加载文本 */}
        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-200 mb-4">
          加载人生模拟
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 mb-6">
          正在构建你的虚拟世界，准备AI叙事引擎...
        </p>

        {/* 进度指示器 */}
        <div className="space-y-4 mb-8">
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400">
              <span>初始化游戏状态</span>
              <span className="font-medium text-emerald-600 dark:text-emerald-400">完成</span>
            </div>
            <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full" style={{ width: '100%' }}></div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400">
              <span>加载AI叙事引擎</span>
              <span className="font-medium text-emerald-600 dark:text-emerald-400">完成</span>
            </div>
            <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full" style={{ width: '100%' }}></div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400">
              <span>构建虚拟环境</span>
              <span className="font-medium text-blue-600 dark:text-blue-400">进行中...</span>
            </div>
            <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 rounded-full animate-pulse" style={{ width: '75%' }}></div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400">
              <span>准备决策系统</span>
              <span className="font-medium text-blue-600 dark:text-blue-400">等待中</span>
            </div>
            <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-slate-300 dark:bg-slate-600 rounded-full" style={{ width: '25%' }}></div>
            </div>
          </div>
        </div>

        {/* 有趣的事实 */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-4 mb-8">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="text-sm text-blue-800 dark:text-blue-200">
              <span className="font-medium">你知道吗?</span> 在这个人生模拟中，每个决策都会触发复杂的因果链条，影响你未来5-10年的发展路径。
            </div>
          </div>
        </div>

        {/* 提示信息 */}
        <div className="text-sm text-slate-500 dark:text-slate-400">
          <p className="mb-2">游戏特色:</p>
          <ul className="space-y-1 list-disc list-inside">
            <li>AI驱动的现实主义叙事</li>
            <li>基于SYNC_BLOCK的自动状态同步</li>
            <li>复杂的因果延迟效应</li>
            <li>动态的时代背景匹配</li>
          </ul>
        </div>
      </div>
    </div>
  );
}