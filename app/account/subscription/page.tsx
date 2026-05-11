'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Loader2, 
  CheckCircle, 
  XCircle, 
  Calendar, 
  CreditCard, 
  RefreshCw,
  AlertCircle,
  ArrowRight,
  Sparkles
} from 'lucide-react';

interface SubscriptionPlan {
  id: string;
  productId: string;
  name: string;
  description: string;
  amount: number;
  currency: string;
  interval: 'day' | 'week' | 'month' | 'year';
  intervalCount: number;
  features: string[];
  trialDays: number;
  mostPopular: boolean;
}

interface SubscriptionDetails {
  id: string;
  status: string;
  currentPeriodEnd: string;
  daysUntilRenewal: number;
  cancelAtPeriodEnd: boolean;
  plan: {
    name: string;
    amount: number;
    interval: string;
  };
}

export default function SubscriptionPage() {
  const router = useRouter();
  
  const [loading, setLoading] = useState(true);
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [currentSubscription, setCurrentSubscription] = useState<SubscriptionDetails | null>(null);
  const [portalUrl, setPortalUrl] = useState<string | null>(null);
  const [checkoutLoading, setCheckoutLoading] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    fetchSubscriptionData();
  }, []);

  const fetchSubscriptionData = async () => {
    try {
      setLoading(true);
      setError(null);

      // 并行获取计划列表和用户订阅信息
      const [plansResponse, subscriptionResponse] = await Promise.all([
        fetch('/api/subscription/plans'),
        fetch('/api/subscription/management'),
      ]);

      const plansData = await plansResponse.json();
      const subscriptionData = await subscriptionResponse.json();

      if (plansData.success) {
        setPlans(plansData.plans);
      }

      if (subscriptionData.success) {
        setCurrentSubscription(subscriptionData.subscription);
        setPortalUrl(subscriptionData.portalUrl);
      }

    } catch (err) {
      console.error('获取订阅数据失败:', err);
      setError('获取订阅数据失败，请刷新页面重试');
    } finally {
      setLoading(false);
    }
  };

  const handleSubscribe = async (priceId: string) => {
    try {
      setCheckoutLoading(priceId);
      setError(null);

      const response = await fetch('/api/subscription/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ priceId }),
      });

      const data = await response.json();

      if (data.success && data.checkoutUrl) {
        // 跳转到Stripe结账页面
        window.location.href = data.checkoutUrl;
      } else {
        setError(data.error || '订阅失败');
      }
    } catch (err) {
      console.error('订阅失败:', err);
      setError('订阅过程出现错误');
    } finally {
      setCheckoutLoading(null);
    }
  };

  const handleManageSubscription = () => {
    if (portalUrl) {
      window.open(portalUrl, '_blank');
    }
  };

  const handleCancelSubscription = async (immediately = false) => {
    if (!confirm(`确定要${immediately ? '立即取消' : '取消'}订阅吗？${immediately ? '立即取消将不会退款。' : '订阅将在当前周期结束后取消。'}`)) {
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const response = await fetch('/api/subscription/management', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          action: immediately ? 'cancel_immediately' : 'cancel' 
        }),
      });

      const data = await response.json();

      if (data.success) {
        setSuccess(data.message);
        // 刷新订阅数据
        setTimeout(() => {
          fetchSubscriptionData();
          setSuccess(null);
        }, 2000);
      } else {
        setError(data.error);
      }
    } catch (err) {
      console.error('取消订阅失败:', err);
      setError('取消订阅失败');
    } finally {
      setLoading(false);
    }
  };

  const handleResumeSubscription = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch('/api/subscription/management', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'resume' }),
      });

      const data = await response.json();

      if (data.success) {
        setSuccess('订阅已恢复');
        // 刷新订阅数据
        setTimeout(() => {
          fetchSubscriptionData();
          setSuccess(null);
        }, 2000);
      } else {
        setError(data.error);
      }
    } catch (err) {
      console.error('恢复订阅失败:', err);
      setError('恢复订阅失败');
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat('zh-CN', {
      style: 'currency',
      currency: currency.toUpperCase(),
      minimumFractionDigits: 0,
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <Loader2 className="w-12 h-12 animate-spin text-blue-500 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-slate-700 dark:text-slate-300">
              加载订阅信息...
            </h2>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* 页面标题 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
            订阅管理
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            选择适合你的人生模拟体验方案
          </p>
        </div>

        {/* 状态提示 */}
        {error && (
          <div className="mb-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4">
            <div className="flex items-center">
              <AlertCircle className="w-5 h-5 text-red-500 dark:text-red-400 mr-2" />
              <span className="text-red-700 dark:text-red-300">{error}</span>
            </div>
          </div>
        )}

        {success && (
          <div className="mb-6 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-xl p-4">
            <div className="flex items-center">
              <CheckCircle className="w-5 h-5 text-emerald-500 dark:text-emerald-400 mr-2" />
              <span className="text-emerald-700 dark:text-emerald-300">{success}</span>
            </div>
          </div>
        )}

        {/* 当前订阅状态 */}
        {currentSubscription && (
          <div className="mb-10">
            <div className="bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl shadow-xl p-6 text-white">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold mb-2">当前订阅</h2>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <CheckCircle className="w-5 h-5 mr-2" />
                      <span className="font-semibold">{currentSubscription.plan.name}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="w-5 h-5 mr-2" />
                      <span>续期: {new Date(currentSubscription.currentPeriodEnd).toLocaleDateString('zh-CN')}</span>
                    </div>
                    {currentSubscription.cancelAtPeriodEnd && (
                      <div className="flex items-center bg-yellow-500/20 px-3 py-1 rounded-full">
                        <XCircle className="w-4 h-4 mr-1" />
                        <span className="text-sm">将在周期结束后取消</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex space-x-3">
                  {portalUrl && (
                    <button
                      onClick={handleManageSubscription}
                      className="px-4 py-2 bg-white/20 hover:bg-white/30 text-white font-medium rounded-lg transition-colors flex items-center"
                    >
                      <CreditCard className="w-4 h-4 mr-2" />
                      管理订阅
                    </button>
                  )}
                  
                  {!currentSubscription.cancelAtPeriodEnd ? (
                    <button
                      onClick={() => handleCancelSubscription(false)}
                      className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-medium rounded-lg transition-colors"
                    >
                      取消订阅
                    </button>
                  ) : (
                    <button
                      onClick={handleResumeSubscription}
                      className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-medium rounded-lg transition-colors flex items-center"
                    >
                      <RefreshCw className="w-4 h-4 mr-2" />
                      恢复订阅
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 订阅计划 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-2xl shadow-lg border overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-xl ${
                plan.mostPopular
                  ? 'border-blue-500 ring-2 ring-blue-500 ring-opacity-50'
                  : 'border-slate-200 dark:border-slate-700'
              } ${
                plan.id === 'free' 
                  ? 'bg-white dark:bg-slate-800' 
                  : 'bg-gradient-to-b from-white to-slate-50 dark:from-slate-800 dark:to-slate-900'
              }`}
            >
              {plan.mostPopular && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-4 py-1 rounded-bl-lg text-sm font-semibold flex items-center">
                  <Sparkles className="w-3 h-3 mr-1" />
                  热门推荐
                </div>
              )}

              <div className="p-8">
                {/* 计划名称和价格 */}
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline mb-2">
                    <span className="text-4xl font-bold text-slate-900 dark:text-white">
                      {formatCurrency(plan.amount, plan.currency)}
                    </span>
                    {plan.amount > 0 && (
                      <span className="ml-2 text-slate-600 dark:text-slate-400">
                        / {plan.interval === 'month' ? '月' : plan.interval === 'year' ? '年' : plan.interval}
                      </span>
                    )}
                  </div>
                  <p className="text-slate-600 dark:text-slate-400">
                    {plan.description}
                  </p>
                </div>

                {/* 功能列表 */}
                <div className="mb-8">
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-4">
                    包含功能:
                  </h4>
                  <ul className="space-y-3">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-emerald-500 dark:text-emerald-400 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-700 dark:text-slate-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 操作按钮 */}
                <div>
                  {plan.id === 'free' && currentSubscription ? (
                    <div className="text-center py-3 px-4 bg-slate-100 dark:bg-slate-700 rounded-lg">
                      <span className="text-slate-600 dark:text-slate-400">
                        当前计划
                      </span>
                    </div>
                  ) : plan.amount === 0 ? (
                    <button
                      onClick={() => router.push('/dashboard')}
                      className="w-full py-3 px-4 bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-white font-semibold rounded-lg transition-all duration-200 flex items-center justify-center"
                    >
                      开始免费体验
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </button>
                  ) : (
                    <button
                      onClick={() => handleSubscribe(plan.id)}
                      disabled={checkoutLoading === plan.id}
                      className={`w-full py-3 px-4 font-semibold rounded-lg transition-all duration-200 flex items-center justify-center ${
                        plan.mostPopular
                          ? 'bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white shadow-lg hover:shadow-xl'
                          : 'bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-white'
                      }`}
                    >
                      {checkoutLoading === plan.productId ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin mr-2" />
                          处理中...
                        </>
                      ) : (
                        <>
                          选择 {plan.name}
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </>
                      )}
                    </button>
                  )}

                  {plan.trialDays > 0 && (
                    <p className="mt-3 text-center text-sm text-slate-600 dark:text-slate-400">
                      {plan.trialDays}天免费试用
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 常见问题 */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8 border border-slate-200 dark:border-slate-700">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
            常见问题
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">
                如何取消订阅？
              </h3>
              <p className="text-slate-600 dark:text-slate-400">
                你可以在"当前订阅"卡片中点击"取消订阅"按钮，或通过Stripe客户门户管理你的订阅。取消后，订阅将在当前计费周期结束后失效。
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">
                订阅包含什么内容？
              </h3>
              <p className="text-slate-600 dark:text-slate-400">
                所有订阅都包含完整的人生模拟游戏体验、AI叙事系统、属性管理、决策记录和基础报告。高级计划还包含更多游戏槽位、高级报告导出和优先客服支持。
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">
                可以随时升级或降级计划吗？
              </h3>
              <p className="text-slate-600 dark:text-slate-400">
                是的，你可以随时升级计划，升级将立即生效并按比例收费。降级计划将在当前计费周期结束后生效。
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">
                支持哪些支付方式？
              </h3>
              <p className="text-slate-600 dark:text-slate-400">
                我们支持所有主要的信用卡和借记卡（Visa、MasterCard、American Express等），通过Stripe安全处理。
              </p>
            </div>
          </div>
        </div>

        {/* 底部信息 */}
        <div className="mt-8 text-center text-slate-500 dark:text-slate-400 text-sm">
          <p>所有支付通过Stripe安全处理。我们不存储任何信用卡信息。</p>
          <p className="mt-2">
            有问题？请联系 
            <a href="mailto:support@mylife.com" className="text-blue-500 hover:underline ml-1">
              support@mylife.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}