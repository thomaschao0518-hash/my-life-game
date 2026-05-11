'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Gamepad2,
  User,
  Settings,
  Menu,
  X,
  LogIn,
  UserPlus
} from 'lucide-react';
import { useAuth } from './auth-provider';

const PLAN_LABELS: Record<string, string> = {
  free: '免费版',
  basic: '基础版会员',
  pro: '专业版会员',
  unlimited: '无限版会员',
};

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [planLabel, setPlanLabel] = useState<string>('');
  const pathname = usePathname();
  const { user, signOut } = useAuth();

  useEffect(() => {
    if (!user) { setPlanLabel(''); return; }
    fetch('/api/subscription/management')
      .then(r => r.ok ? r.json() : null)
      .then(data => {
        const plan: string = data?.userSubscription?.plan ?? 'free';
        setPlanLabel(PLAN_LABELS[plan] ?? plan);
      })
      .catch(() => setPlanLabel(''));
  }, [user]);

  const navigation = [
    { name: '首页', href: '/', icon: Home },
    { name: '游戏大厅', href: '/dashboard', icon: Gamepad2 },
    { name: '创建游戏', href: '/create', icon: User },
    { name: '账号设置', href: '/account/settings', icon: Settings },
  ];

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* 左侧logo和品牌 */}
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <Link href="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-600 to-primary-400 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">ML</span>
                </div>
                <span className="text-xl font-bold text-gray-900 dark:text-white">
                  My Life <span className="text-primary-600">v4.3</span>
                </span>
              </Link>
            </div>

            {/* 桌面导航 */}
            <div className="hidden md:ml-6 md:flex md:space-x-4">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`inline-flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-primary-50 dark:bg-gray-700 text-primary-600 dark:text-primary-400'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    <Icon className="mr-2 h-4 w-4" />
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* 右侧用户区域 */}
          <div className="flex items-center space-x-4">
            {/* 用户信息 */}
            {user ? (
              <div className="hidden md:flex items-center space-x-3">
                <div className="flex flex-col items-end">
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {user.email?.split('@')[0]}
                  </span>
                  {planLabel && (
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {planLabel}
                    </span>
                  )}
                </div>
                <button
                  onClick={() => signOut()}
                  className="btn-secondary text-sm"
                >
                  退出
                </button>
              </div>
            ) : (
              <div className="hidden md:flex items-center space-x-3">
                <Link
                  href="/auth/login"
                  className="btn-secondary text-sm inline-flex items-center"
                >
                  <LogIn className="mr-2 h-4 w-4" />
                  登录
                </Link>
                <Link
                  href="/auth/register"
                  className="btn-primary text-sm inline-flex items-center"
                >
                  <UserPlus className="mr-2 h-4 w-4" />
                  注册
                </Link>
              </div>
            )}

            {/* 移动菜单按钮 */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500"
            >
              <span className="sr-only">打开主菜单</span>
              {isMenuOpen ? (
                <X className="block h-6 w-6" />
              ) : (
                <Menu className="block h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 移动菜单 */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-gray-200 dark:border-gray-700">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`block px-3 py-2 rounded-md text-base font-medium ${
                    isActive
                      ? 'bg-primary-50 dark:bg-gray-700 text-primary-600 dark:text-primary-400'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <div className="flex items-center">
                    <Icon className="mr-3 h-5 w-5" />
                    {item.name}
                  </div>
                </Link>
              );
            })}

            {/* 移动端用户区域 */}
            <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mt-4">
              {user ? (
                <div className="space-y-3">
                  <div className="px-3">
                    <div className="text-sm font-medium text-gray-900 dark:text-white">
                      {user.email}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      已登录
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      signOut();
                      setIsMenuOpen(false);
                    }}
                    className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white"
                  >
                    退出登录
                  </button>
                </div>
              ) : (
                <div className="space-y-3 px-3">
                  <Link
                    href="/auth/login"
                    className="block w-full text-center px-3 py-2 rounded-md text-base font-medium bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    登录
                  </Link>
                  <Link
                    href="/auth/register"
                    className="block w-full text-center px-3 py-2 rounded-md text-base font-medium bg-primary-600 text-white hover:bg-primary-700"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    注册
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}