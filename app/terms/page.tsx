import Link from 'next/link';

export const metadata = { title: '服务条款 — My Life v4.3' };

export default function TermsPage() {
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
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">服务条款</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">最后更新：2026年5月</p>
          </div>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">1. 接受条款</h2>
            <p className="text-gray-600 dark:text-gray-400">
              通过访问或使用 My Life v4.3（以下简称"本服务"），你表示已阅读、理解并同意受本服务条款约束。
              如不同意，请勿使用本服务。
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">2. 服务描述</h2>
            <p className="text-gray-600 dark:text-gray-400">
              My Life v4.3 是一款基于人工智能的人生模拟工具，旨在帮助用户通过虚拟决策获得人生洞察。
              本服务提供的所有内容均为模拟性质，不构成任何专业建议（包括但不限于职业、财务、医疗或法律建议）。
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">3. 账户与安全</h2>
            <p className="text-gray-600 dark:text-gray-400">
              你有责任维护账户凭据的安全，并对账户下发生的所有活动负责。
              如发现账户未经授权使用，请立即联系我们。我们保留在违反条款时终止账户的权利。
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">4. 订阅与付款</h2>
            <p className="text-gray-600 dark:text-gray-400">
              付费订阅通过 Stripe 安全处理。订阅费用在每个计费周期开始时收取。
              你可以随时取消订阅，取消后将在当前计费周期结束时生效，已付费用不予退款，
              但你可在剩余周期内继续享受服务。
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">5. 知识产权</h2>
            <p className="text-gray-600 dark:text-gray-400">
              本服务的界面设计、代码及品牌归 My Life 团队所有。
              用户在游戏过程中生成的剧情内容由 AI 产生，用户对自己输入的决策内容拥有权利，
              但不对 AI 生成的叙事主张版权。
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">6. 免责声明</h2>
            <p className="text-gray-600 dark:text-gray-400">
              本服务按"现状"提供，不提供任何明示或暗示的保证。
              我们不保证 AI 生成内容的准确性、完整性或适用性。
              在适用法律允许的最大范围内，我们对任何间接、偶发或后果性损害不承担责任。
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">7. 条款变更</h2>
            <p className="text-gray-600 dark:text-gray-400">
              我们可能不时修改本条款。重大变更将通过账户邮箱通知。
              变更生效后继续使用本服务视为接受新条款。
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">8. 联系我们</h2>
            <p className="text-gray-600 dark:text-gray-400">
              如对本条款有任何疑问，请发送邮件至{' '}
              <a href="mailto:support@mylife.com" className="text-primary-600 dark:text-primary-400 hover:underline">
                support@mylife.com
              </a>
            </p>
          </section>

          <div className="pt-4 border-t border-gray-200 dark:border-gray-700 text-sm text-gray-500 dark:text-gray-400">
            另请参阅我们的{' '}
            <Link href="/privacy" className="text-primary-600 dark:text-primary-400 hover:underline">
              隐私政策
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
