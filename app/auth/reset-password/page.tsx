'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Lock, AlertCircle, CheckCircle } from 'lucide-react';
import { supabase } from '@/supabase-client';

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const [sessionReady, setSessionReady] = useState(false);

  // Supabase embeds the recovery token in the URL fragment (#access_token=...).
  // The SDK picks it up automatically via onAuthStateChange with event PASSWORD_RECOVERY.
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY') {
        setSessionReady(true);
      }
    });
    return () => subscription.unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password.length < 8) {
      setError('密码至少需要 8 个字符');
      return;
    }
    if (password !== confirmPassword) {
      setError('两次输入的密码不一致');
      return;
    }

    setIsLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      setDone(true);
      setTimeout(() => router.replace('/auth/login'), 3000);
    } catch (err: any) {
      setError(err.message || '密码重置失败，请重试');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 animate-fade-in">
        {/* Logo */}
        <div className="text-center">
          <Link href="/" className="inline-flex items-center justify-center mb-6">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary-600 to-primary-400 flex items-center justify-center">
              <span className="text-white font-bold text-lg">ML</span>
            </div>
          </Link>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">设置新密码</h2>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            请输入你的新密码
          </p>
        </div>

        <div className="card">
          {done ? (
            <div className="text-center space-y-4">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 dark:bg-green-900">
                <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">密码已重置</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                密码已成功更新，即将跳转到登录页面…
              </p>
              <Link
                href="/auth/login"
                className="inline-flex items-center text-primary-600 dark:text-primary-400 hover:underline text-sm"
              >
                立即登录
              </Link>
            </div>
          ) : !sessionReady ? (
            <div className="text-center space-y-4">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-yellow-100 dark:bg-yellow-900">
                <AlertCircle className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">链接无效或已过期</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                请重新申请密码重置链接。重置链接有效期为 1 小时。
              </p>
              <Link
                href="/auth/forgot-password"
                className="inline-flex items-center text-primary-600 dark:text-primary-400 hover:underline text-sm"
              >
                重新发送重置邮件
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="rounded-md bg-red-50 dark:bg-red-900/20 p-4">
                  <div className="flex">
                    <AlertCircle className="h-5 w-5 text-red-400 dark:text-red-300 mr-3 flex-shrink-0" />
                    <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="password" className="label">新密码</label>
                <div className="mt-1 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="new-password"
                    required
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="input-field pl-10"
                    placeholder="至少 8 个字符"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="confirmPassword" className="label">确认新密码</label>
                <div className="mt-1 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    autoComplete="new-password"
                    required
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    className="input-field pl-10"
                    placeholder="再次输入新密码"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary w-full inline-flex items-center justify-center"
              >
                {isLoading ? (
                  <>
                    <div className="loading-spinner w-5 h-5 border-2 mr-2" />
                    保存中...
                  </>
                ) : (
                  '保存新密码'
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
