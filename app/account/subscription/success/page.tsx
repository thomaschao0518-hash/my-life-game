'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle, Loader2, Gamepad2, ArrowRight } from 'lucide-react';

export default function SubscriptionSuccessPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const sessionId = searchParams.get('session_id');

  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');

  useEffect(() => {
    if (!sessionId) {
      // No session ID — likely a direct navigation, redirect away
      router.replace('/account/subscription');
      return;
    }

    // Give Stripe's webhook a moment to process, then confirm by polling
    // the management endpoint until the plan is no longer 'free', or time out.
    let attempts = 0;
    const maxAttempts = 6;

    const poll = async () => {
      try {
        const res = await fetch('/api/subscription/management');
        if (!res.ok) { setStatus('success'); return; } // best-effort
        const data = await res.json();
        const plan: string = data?.userSubscription?.plan ?? 'free';
        if (plan !== 'free' || attempts >= maxAttempts) {
          setStatus('success');
        } else {
          attempts++;
          setTimeout(poll, 2000);
        }
      } catch {
        setStatus('success'); // show success anyway — webhook may still be in-flight
      }
    };

    poll();
  }, [sessionId, router]);

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 animate-spin text-primary-600 mx-auto" />
          <p className="text-gray-600 dark:text-gray-400">正在确认订阅状态...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 py-12 px-4">
      <div className="max-w-md w-full text-center space-y-8 animate-fade-in">
        {/* Success icon */}
        <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-green-100 dark:bg-green-900">
          <CheckCircle className="h-12 w-12 text-green-600 dark:text-green-400" />
        </div>

        <div className="space-y-3">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">订阅成功！</h1>
          <p className="text-gray-600 dark:text-gray-400">
            感谢你的支持。你的订阅已激活，现在可以享受更多人生模拟游戏了。
          </p>
        </div>

        {/* What's next */}
        <div className="card text-left space-y-4">
          <h2 className="font-semibold text-gray-900 dark:text-white">接下来</h2>
          <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
            <li className="flex items-start">
              <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
              订阅确认邮件将发送至你的注册邮箱
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
              游戏数量限制已更新，可立即创建新游戏
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
              在账户设置中可随时管理或取消订阅
            </li>
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/dashboard"
            className="btn-primary inline-flex items-center justify-center"
          >
            <Gamepad2 className="mr-2 h-4 w-4" />
            前往游戏大厅
          </Link>
          <Link
            href="/create"
            className="btn-secondary inline-flex items-center justify-center"
          >
            创建新游戏
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>

        <p className="text-xs text-gray-500 dark:text-gray-400">
          有问题？联系{' '}
          <a href="mailto:support@mylife.com" className="text-primary-600 dark:text-primary-400 hover:underline">
            support@mylife.com
          </a>
        </p>
      </div>
    </div>
  );
}
