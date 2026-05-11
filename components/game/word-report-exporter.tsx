'use client';

import { useState } from 'react';
import { Download, FileText, Loader2 } from 'lucide-react';
import { WordExporter } from '@/lib/word-exporter';
import type { Game, Decision, FinalReport } from '@/types';

interface WordReportExporterProps {
  game: Game;
  decisions: Decision[];
  finalReport: FinalReport;
  variant?: 'primary' | 'secondary';
}

export default function WordReportExporter({ 
  game, 
  decisions, 
  finalReport,
  variant = 'primary' 
}: WordReportExporterProps) {
  const [isExporting, setIsExporting] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);
  const [exportSuccess, setExportSuccess] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);
    setExportError(null);
    setExportSuccess(false);
    
    try {
      // 构建玩家档案数据
      const playerProfile = {
        id: game.id,
        user_id: game.user_id,
        playerName: game.player_name,
        birthYear: game.birth_year,
        note: game.note || '',
        status: game.status,
        dna: game.dna,
        talents: game.talents || [],
        currentYear: game.current_year,
        currentAge: game.current_age,
        location: game.location || '',
        career: game.career || '',
        attributes: game.attributes,
        personality: game.personality,
        family: game.family || {
          marriage: 'single',
          spouse: null,
          children: []
        },
        finalReport: finalReport
      };

      // 调用Word导出器
      await WordExporter.exportFinalReport(playerProfile, decisions, finalReport);
      
      setExportSuccess(true);
      
      // 3秒后重置成功状态
      setTimeout(() => {
        setExportSuccess(false);
      }, 3000);
      
    } catch (error) {
      console.error('Word导出失败:', error);
      setExportError(
        error instanceof Error 
          ? error.message 
          : '导出失败，请稍后重试'
      );
    } finally {
      setIsExporting(false);
    }
  };

  const getButtonStyles = () => {
    if (variant === 'secondary') {
      return 'w-full px-4 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white font-medium rounded-lg transition-all duration-200 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]';
    }
    
    return 'px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2';
  };

  return (
    <div className="relative">
      <button
        onClick={handleExport}
        disabled={isExporting}
        className={getButtonStyles()}
      >
        {isExporting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            {variant === 'primary' && '正在导出...'}
          </>
        ) : (
          <>
            {exportSuccess ? (
              <>
                <FileText className="w-5 h-5" />
                {variant === 'primary' && '导出成功！'}
              </>
            ) : (
              <>
                <Download className="w-5 h-5" />
                {variant === 'primary' && '导出Word报告'}
              </>
            )}
          </>
        )}
      </button>
      
      {/* 错误提示 */}
      {exportError && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 px-3 py-2 rounded-lg text-sm">
          {exportError}
        </div>
      )}
      
      {/* 成功提示 */}
      {exportSuccess && variant === 'primary' && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 px-3 py-2 rounded-lg text-sm">
          报告已开始下载，请查看您的下载文件夹
        </div>
      )}
      
      {/* 信息提示 */}
      {variant === 'secondary' && (
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 text-center">
          生成包含完整分析的专业Word文档
        </p>
      )}
    </div>
  );
}