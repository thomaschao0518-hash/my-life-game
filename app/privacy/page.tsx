import Link from 'next/link';

export const metadata = { title: '隐私政策 — My Life v4.3' };

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <Link href="/" className="text-primary-600 dark:text-primary-400 hover:underline text-sm">
            ← 返回首页
          </Link>
        </div>

        <div className="card space-y-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">隐私政策</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">最后更新：2026年5月</p>
          </div>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">1. 我们收集的信息</h2>
            <p className="text-gray-600 dark:text-gray-400">我们收集以下类型的信息：</p>
            <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-400 ml-2">
              <li><strong>账户信息</strong>：注册时提供的邮箱地址和昵称。</li>
              <li><strong>游戏数据</strong>：你创建的 DNA 档案、游戏决策记录及 AI 生成的对话内容。</li>
              <li><strong>支付信息</strong>：订阅相关数据由 Stripe 处理，我们不存储信用卡号。</li>
              <li><strong>使用数据</strong>：访问日志、功能使用情况等匿名统计数据。</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">2. 信息使用方式</h2>
            <p className="text-gray-600 dark:text-gray-400">我们使用所收集的信息用于：</p>
            <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-400 ml-2">
              <li>提供、维护和改进本服务</li>
              <li>生成 AI 人生叙事（游戏数据会发送至 Anthropic API）</li>
              <li>处理订阅和付款</li>
              <li>发送服务相关通知（不发送营销邮件，除非你明确同意）</li>
              <li>保障账户安全和防止滥用</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">3. 第三方服务</h2>
            <p className="text-gray-600 dark:text-gray-400">
              本服务使用以下第三方服务，它们各自拥有独立的隐私政策：
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-400 ml-2">
              <li><strong>Supabase</strong>：账户认证和数据存储</li>
              <li><strong>Anthropic</strong>：AI 叙事生成（游戏内容会发送至其 API）</li>
              <li><strong>Stripe</strong>：订阅付款处理</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">4. 数据安全</h2>
            <p className="text-gray-600 dark:text-gray-400">
              所有数据通过 HTTPS 加密传输，并存储在受行业标准保护的 Supabase 数据库中。
              数据库启用行级安全策略（RLS），确保用户只能访问自己的数据。
              尽管如此，互联网上的数据传输无法保证绝对安全，请妥善保管你的账户凭据。
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">5. 数据保留与删除</h2>
            <p className="text-gray-600 dark:text-gray-400">
              你的游戏数据在账户存续期间保留。
              如需删除账户及所有相关数据，请发送邮件至{' '}
              <a href="mailto:support@mylife.com" className="text-primary-600 dark:text-primary-400 hover:underline">
                support@mylife.com
              </a>
              ，我们将在 30 个工作日内处理。
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">6. 你的权利</h2>
            <p className="text-gray-600 dark:text-gray-400">你有权：</p>
            <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-400 ml-2">
              <li>访问我们持有的关于你的个人数据</li>
              <li>更正不准确的数据</li>
              <li>请求删除你的数据</li>
              <li>导出你的游戏记录</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">7. 联系我们</h2>
            <p className="text-gray-600 dark:text-gray-400">
              如对本隐私政策有任何疑问，请联系{' '}
              <a href="mailto:support@mylife.com" className="text-primary-600 dark:text-primary-400 hover:underline">
                support@mylife.com
              </a>
            </p>
          </section>

          <div className="pt-4 border-t border-gray-200 dark:border-gray-700 text-sm text-gray-500 dark:text-gray-400">
            另请参阅我们的{' '}
            <Link href="/terms" className="text-primary-600 dark:text-primary-400 hover:underline">
              服务条款
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
