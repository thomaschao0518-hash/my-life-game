import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { getGameById, getDecisionsByGameId } from '@/lib/game-db';
import { getCurrentUser } from '@/lib/auth';
import WordReportExporter from '@/components/game/word-report-exporter';
import ReportLoader from '@/components/game/report-loader';
import ReportSummary from '@/components/game/report-summary';
import ReportCharts from '@/components/game/report-charts';
import ReportDecisions from '@/components/game/report-decisions';

interface ReportPageProps {
  params: Promise<{ id: string }>;
}

export default async function ReportPage(props: ReportPageProps) {
  const params = await props.params;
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
  
  // 检查游戏状态 - 必须已完成
  if (game.status !== 'completed') {
    redirect(`/game/${id}?error=game_not_completed`);
  }
  
  // 获取决策记录
  const decisions = await getDecisionsByGameId(id);
  
  // 如果没有终局报告，重定向
  if (!game.final_report) {
    redirect(`/game/${id}?error=no_final_report`);
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <Suspense fallback={<ReportLoader />}>
        <div className="container mx-auto px-4 py-8">
          {/* 报告头部 */}
          <div className="mb-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2">
                  终局审计报告
                </h1>
                <p className="text-lg text-slate-600 dark:text-slate-300">
                  {game.player_name}的人生模拟游戏结果分析
                </p>
                <div className="flex items-center gap-3 mt-4">
                  <span className="px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold rounded-full">
                    游戏ID: {game.id.slice(0, 8)}...
                  </span>
                  <span className={`px-4 py-2 font-semibold rounded-full ${
                    game.final_report.grade === 'S' ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-white' :
                    game.final_report.grade.startsWith('A') ? 'bg-gradient-to-r from-emerald-500 to-green-500 text-white' :
                    game.final_report.grade.startsWith('B') ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white' :
                    'bg-gradient-to-r from-slate-500 to-gray-500 text-white'
                  }`}>
                    最终评级: {game.final_report.grade}
                  </span>
                </div>
              </div>
              
              <div className="flex flex-col gap-3">
                <WordReportExporter 
                  game={game} 
                  decisions={decisions}
                  finalReport={game.final_report}
                />
                <a
                  href={`/game/${id}`}
                  className="px-6 py-3 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-medium rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors text-center"
                >
                  返回游戏
                </a>
              </div>
            </div>
          </div>
          
          {/* 报告内容 */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* 左侧摘要区 */}
            <div className="lg:col-span-1 space-y-6">
              {/* 执行摘要 */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 border border-slate-200 dark:border-slate-700">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                  执行摘要
                </h2>
                <ReportSummary game={game} />
              </div>
              
              {/* 关键指标 */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 border border-slate-200 dark:border-slate-700">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                  关键指标
                </h2>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600 dark:text-slate-300">游戏年龄</span>
                    <span className="font-bold text-lg">{game.current_age}岁</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600 dark:text-slate-300">游戏跨度</span>
                    <span className="font-bold text-lg">
                      {game.birth_year + 18} - {game.current_year}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600 dark:text-slate-300">总决策数</span>
                    <span className="font-bold text-lg">{decisions.length}次</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600 dark:text-slate-300">经历时代</span>
                    <span className="font-bold text-lg">{game.game_state?.current_era || '未知'}</span>
                  </div>
                </div>
              </div>
              
              {/* 快速操作 */}
              <div className="bg-gradient-to-br from-blue-500 to-indigo-500 rounded-2xl shadow-xl p-6 text-white">
                <h2 className="text-xl font-bold mb-4">导出选项</h2>
                <div className="space-y-3">
                  <WordReportExporter 
                    game={game} 
                    decisions={decisions}
                    finalReport={game.final_report}
                    variant="secondary"
                  />
                  <button className="w-full px-4 py-3 bg-white/20 hover:bg-white/30 text-white font-medium rounded-lg transition-colors">
                    PDF报告
                  </button>
                  <button className="w-full px-4 py-3 bg-white/20 hover:bg-white/30 text-white font-medium rounded-lg transition-colors">
                    分享报告
                  </button>
                </div>
              </div>
            </div>
            
            {/* 主要内容区 */}
            <div className="lg:col-span-2 space-y-8">
              {/* 评分与评价 */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 border border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    终局评价
                  </h2>
                  <div className={`text-3xl font-bold px-4 py-2 rounded-lg ${
                    game.final_report.grade === 'S' ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-white' :
                    game.final_report.grade.startsWith('A') ? 'bg-gradient-to-r from-emerald-500 to-green-500 text-white' :
                    game.final_report.grade.startsWith('B') ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white' :
                    'bg-gradient-to-r from-slate-500 to-gray-500 text-white'
                  }`}>
                    {game.final_report.grade}
                  </div>
                </div>
                <div className="prose prose-slate dark:prose-invert max-w-none">
                  <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
                    {game.final_report.rating}
                  </p>
                </div>
                
                {/* 成功与代价因素 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                  <div className="bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 p-5 rounded-xl">
                    <h3 className="font-bold text-emerald-800 dark:text-emerald-300 mb-3 flex items-center">
                      <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2"></span>
                      成功因素
                    </h3>
                    <ul className="space-y-2">
                      {game.final_report.success_factors.map((factor, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-emerald-500 mr-2">✓</span>
                          <span className="text-slate-700 dark:text-slate-300">{factor}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="bg-gradient-to-br from-rose-50 to-pink-50 dark:from-rose-900/20 dark:to-pink-900/20 p-5 rounded-xl">
                    <h3 className="font-bold text-rose-800 dark:text-rose-300 mb-3 flex items-center">
                      <span className="w-2 h-2 bg-rose-500 rounded-full mr-2"></span>
                      代价因素
                    </h3>
                    <ul className="space-y-2">
                      {game.final_report.failure_factors.map((factor, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-rose-500 mr-2">✗</span>
                          <span className="text-slate-700 dark:text-slate-300">{factor}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              
              {/* 数据可视化 */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 border border-slate-200 dark:border-slate-700">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
                  数据可视化
                </h2>
                <ReportCharts 
                  game={game}
                  decisions={decisions}
                  finalReport={game.final_report}
                />
              </div>
              
              {/* 决策历史 */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 border border-slate-200 dark:border-slate-700">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
                  决策历史分析
                </h2>
                <ReportDecisions decisions={decisions} />
              </div>
              
              {/* 建议与反思 */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl shadow-xl p-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  💡 如果重来，你可以...
                </h2>
                <div className="space-y-4">
                  {game.final_report.advice.map((advice, index) => (
                    <div key={index} className="bg-white/70 dark:bg-slate-800/70 p-4 rounded-lg">
                      <div className="flex items-start">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-bold rounded-full flex items-center justify-center mr-3">
                          {index + 1}
                        </div>
                        <p className="text-slate-700 dark:text-slate-300 flex-1">{advice}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          {/* 底部信息 */}
          <div className="mt-8 text-center text-slate-500 dark:text-slate-400 text-sm">
            <p>报告生成时间: {new Date().toLocaleString('zh-CN')}</p>
            <p className="mt-2">© {new Date().getFullYear()} My Life Team. 本报告为模拟人生游戏结果，仅供参考娱乐。</p>
          </div>
        </div>
      </Suspense>
    </div>
  );
}