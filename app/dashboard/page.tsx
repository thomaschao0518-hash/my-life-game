'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Gamepad2, 
  Plus, 
  Clock, 
  CheckCircle, 
  Pause, 
  Trash2,
  BarChart3,
  Users,
  TrendingUp,
  Calendar,
  Search,
  Filter,
  MoreVertical
} from 'lucide-react';
import { useAuth } from '@/components/auth-provider';
import { GameDB } from '@/supabase-client';

interface Game {
  id: string;
  playerName: string;
  birthYear: number;
  status: 'active' | 'completed' | 'paused';
  currentYear: number;
  currentAge: number;
  location: string;
  career: string;
  attributes: any;
  createdAt: string;
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [games, setGames] = useState<Game[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  useEffect(() => {
    if (user) {
      loadGames();
    }
  }, [user]);

  const loadGames = async () => {
    try {
      setIsLoading(true);
      const rows = await GameDB.getUserGames();
      const mapped: Game[] = (rows || []).map((row: any) => ({
        id: row.id,
        playerName: row.player_name,
        birthYear: row.birth_year,
        status: row.status,
        currentYear: row.current_year,
        currentAge: row.current_age,
        location: row.location || '未知',
        career: row.career || '未知',
        attributes: row.attributes || {},
        createdAt: row.created_at,
      }));
      setGames(mapped);
    } catch (error) {
      console.error('加载游戏失败:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredGames = games.filter(game => {
    const matchesSearch = 
      game.playerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      game.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      game.career.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterStatus === 'all' || game.status === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <Clock className="h-4 w-4 text-green-500" />;
      case 'completed': return <CheckCircle className="h-4 w-4 text-blue-500" />;
      case 'paused': return <Pause className="h-4 w-4 text-yellow-500" />;
      default: return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300';
      case 'completed': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300';
      case 'paused': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return '进行中';
      case 'completed': return '已完成';
      case 'paused': return '已暂停';
      default: return '未知';
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mx-auto mb-4">
            <Users className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            请先登录
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            登录后可以查看和管理你的游戏档案
          </p>
          <Link
            href="/auth/login"
            className="btn-primary inline-flex items-center"
          >
            前往登录
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 标题区域 */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            游戏大厅
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            管理你的人生模拟游戏，继续未完成的旅程或开始新的冒险
          </p>
        </div>

        {/* 统计卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center">
              <div className="w-12 h-12 rounded-lg bg-primary-100 dark:bg-primary-900 flex items-center justify-center mr-4">
                <Gamepad2 className="h-6 w-6 text-primary-600 dark:text-primary-400" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">总游戏数</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {games.length}
                </p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <div className="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-900 flex items-center justify-center mr-4">
                <Clock className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">进行中</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {games.filter(g => g.status === 'active').length}
                </p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900 flex items-center justify-center mr-4">
                <CheckCircle className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">已完成</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {games.filter(g => g.status === 'completed').length}
                </p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <div className="w-12 h-12 rounded-lg bg-purple-100 dark:bg-purple-900 flex items-center justify-center mr-4">
                <BarChart3 className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">平均年龄</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {games.length > 0 
                    ? Math.round(games.reduce((sum, g) => sum + g.currentAge, 0) / games.length)
                    : 0}岁
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 操作栏 */}
        <div className="card mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex-1">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input-field pl-10"
                  placeholder="搜索游戏名称、地点或职业..."
                />
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Filter className="h-5 w-5 text-gray-400" />
                </div>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="input-field pl-10"
                >
                  <option value="all">所有状态</option>
                  <option value="active">进行中</option>
                  <option value="completed">已完成</option>
                  <option value="paused">已暂停</option>
                </select>
              </div>

              <Link
                href="/create"
                className="btn-primary inline-flex items-center"
              >
                <Plus className="h-4 w-4 mr-2" />
                创建新游戏
              </Link>
            </div>
          </div>
        </div>

        {/* 游戏列表 */}
        <div className="card">
          {isLoading ? (
            <div className="text-center py-12">
              <div className="loading-spinner w-12 h-12 border-4 mx-auto mb-4"></div>
              <p className="text-gray-600 dark:text-gray-400">加载游戏中...</p>
            </div>
          ) : filteredGames.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mx-auto mb-4">
                <Gamepad2 className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                {searchTerm || filterStatus !== 'all' ? '未找到匹配的游戏' : '还没有游戏'}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {searchTerm || filterStatus !== 'all' 
                  ? '尝试调整搜索条件或筛选状态'
                  : '创建你的第一个游戏，开始人生模拟之旅'
                }
              </p>
              <Link
                href="/create"
                className="btn-primary inline-flex items-center"
              >
                <Plus className="h-4 w-4 mr-2" />
                创建新游戏
              </Link>
            </div>
          ) : (
            <div className="overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredGames.map((game) => (
                  <div
                    key={game.id}
                    className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                          {game.playerName}的人生
                        </h3>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(game.status)}`}>
                            <span className="flex items-center">
                              {getStatusIcon(game.status)}
                              <span className="ml-1">{getStatusText(game.status)}</span>
                            </span>
                          </span>
                          <span className="text-sm text-gray-500 dark:text-gray-400">
                            {game.birthYear}年出生
                          </span>
                        </div>
                      </div>
                      <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                        <MoreVertical className="h-5 w-5" />
                      </button>
                    </div>

                    <div className="space-y-3 mb-4">
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                        <Calendar className="h-4 w-4 mr-2" />
                        当前：{game.currentYear}年 ({game.currentAge}岁)
                      </div>
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                        <TrendingUp className="h-4 w-4 mr-2" />
                        职业：{game.career} · {game.location}
                      </div>
                    </div>

                    {/* 属性预览 */}
                    <div className="mb-4">
                      <div className="grid grid-cols-3 gap-2">
                        {Object.entries(game.attributes).slice(0, 3).map(([key, value]) => {
                          const attributeNames: Record<string, string> = {
                            energy: '精力',
                            wealth: '财富',
                            health: '健康',
                            skill: '技能',
                            reputation: '声望',
                            happiness: '幸福',
                          };
                          return (
                            <div key={key} className="text-center">
                              <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                                {attributeNames[key]}
                              </div>
                              <div className="progress-bar">
                                <div 
                                  className={`progress-fill ${
                                    (value as number) >= 70 ? 'bg-green-500' :
                                    (value as number) >= 40 ? 'bg-yellow-500' : 'bg-red-500'
                                  }`}
                                  style={{ width: `${value}%` }}
                                />
                              </div>
                              <div className="text-xs font-medium text-gray-700 dark:text-gray-300 mt-1">
                                {value}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t border-gray-100 dark:border-gray-700">
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        创建于 {new Date(game.createdAt).toLocaleDateString('zh-CN')}
                      </div>
                      <div className="flex space-x-2">
                        {game.status === 'active' && (
                          <Link
                            href={`/game/${game.id}`}
                            className="btn-primary text-sm px-3 py-1"
                          >
                            继续游戏
                          </Link>
                        )}
                        {game.status === 'completed' && (
                          <Link
                            href={`/game/${game.id}/audit`}
                            className="btn-secondary text-sm px-3 py-1"
                          >
                            查看报告
                          </Link>
                        )}
                        {game.status === 'paused' && (
                          <Link
                            href={`/game/${game.id}`}
                            className="btn-secondary text-sm px-3 py-1"
                          >
                            恢复游戏
                          </Link>
                        )}
                        <button className="p-1 text-gray-400 hover:text-red-500">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 使用提示 */}
        <div className="mt-8">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
              使用提示
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center mr-3 flex-shrink-0">
                  <span className="text-primary-600 dark:text-primary-400 font-semibold">1</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">创建多个游戏</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    尝试不同的DNA档案，体验平行人生的差异
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center mr-3 flex-shrink-0">
                  <span className="text-primary-600 dark:text-primary-400 font-semibold">2</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">定期存档</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    重要决策后可以暂停游戏，稍后继续
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center mr-3 flex-shrink-0">
                  <span className="text-primary-600 dark:text-primary-400 font-semibold">3</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">导出报告</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    游戏结束后可以导出详细的终局审计报告
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}