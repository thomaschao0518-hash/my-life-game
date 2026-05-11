import Link from 'next/link';
import {
  Brain,
  Target,
  BarChart3,
  Users,
  Shield,
  Zap,
  ArrowRight,
  CheckCircle,
  Rocket
} from 'lucide-react';

export default function HomePage() {
  const features = [
    {
      icon: Brain,
      title: 'AI驱动的人生模拟',
      description: '基于Claude Sonnet 4的智能引擎，生成真实、有深度的人生叙事。',
      color: 'text-primary-600 dark:text-primary-400',
      bgColor: 'bg-primary-50 dark:bg-primary-900/20',
    },
    {
      icon: Target,
      title: '时代严格匹配',
      description: '所有事件、薪资、社会背景与真实历史年份完全对应，还原真实时代。',
      color: 'text-success-600 dark:text-success-400',
      bgColor: 'bg-success-50 dark:bg-success-900/20',
    },
    {
      icon: BarChart3,
      title: '六维属性系统',
      description: '精力、财富、健康、技能、声望、幸福感，全面评估人生状态。',
      color: 'text-warning-600 dark:text-warning-400',
      bgColor: 'bg-warning-50 dark:bg-warning-900/20',
    },
    {
      icon: Users,
      title: '家庭与社交系统',
      description: '婚姻、子女、人际关系，模拟真实的社会互动和情感连接。',
      color: 'text-purple-600 dark:text-purple-400',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
    },
    {
      icon: Shield,
      title: '隐私安全保护',
      description: '端到端加密，数据完全属于你，我们绝不分享你的个人数据。',
      color: 'text-indigo-600 dark:text-indigo-400',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20',
    },
    {
      icon: Zap,
      title: '快速启动',
      description: '只需5分钟创建DNA档案，立即开始你的人生模拟旅程。',
      color: 'text-pink-600 dark:text-pink-400',
      bgColor: 'bg-pink-50 dark:bg-pink-900/20',
    },
  ];


  return (
    <div className="bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
          <div className="animate-fade-in">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              体验
              <span className="text-primary-600 dark:text-primary-400 ml-3">选择的重量</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              My Life v4.3 是一个基于AI大语言模型的人生模拟工具。
              在安全的虚拟空间中体验选择的代价、时间的不可逆、运气的重要性，
              为真实人生提供决策参考。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/create"
                className="btn-primary px-8 py-3 text-lg inline-flex items-center justify-center"
              >
                开始人生模拟
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                href="/dashboard"
                className="btn-secondary px-8 py-3 text-lg"
              >
                查看示例游戏
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              为什么选择 My Life v4.3？
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              我们不是传统游戏，而是一个足够真实的人生推演引擎
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="card hover:shadow-lg transition-shadow duration-300 animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`w-12 h-12 rounded-lg ${feature.bgColor} flex items-center justify-center mb-4`}>
                    <Icon className={`h-6 w-6 ${feature.color}`} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              如何开始？
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              只需四步，开启你的人生模拟之旅
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: '创建DNA档案',
                description: '填写兴趣、能力、家庭背景等基本信息',
              },
              {
                step: '02',
                title: '高考志愿决策',
                description: '根据你的分数和时代背景选择院校专业',
              },
              {
                step: '03',
                title: '人生历程推进',
                description: '在关键节点做出选择，观察决策的长期影响',
              },
              {
                step: '04',
                title: '获得终局报告',
                description: '生成详细的人生审计报告和反思建议',
              },
            ].map((step, index) => (
              <div key={index} className="relative">
                <div className="card text-center h-full">
                  <div className="w-16 h-16 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {step.description}
                  </p>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2">
                    <ArrowRight className="h-6 w-6 text-gray-400" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Early Access Section */}
      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium mb-6">
            <Rocket className="h-4 w-4 mr-2" />
            现已开放早期体验
          </div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            成为第一批体验者
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto">
            My Life v4.3 正处于早期公测阶段。现在加入，免费体验完整的人生模拟，
            并直接影响产品的未来方向。
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: '完整免费体验',
                description: '首个人生模拟完全免费，无需信用卡，从出生到65岁的完整旅程。',
              },
              {
                title: '真实AI叙事',
                description: '由 Claude 驱动，每次叙事都是独一无二的，严格匹配你所处的历史年代。',
              },
              {
                title: '你的反馈塑造产品',
                description: '早期用户的意见直接影响功能迭代。我们认真对待每一条建议。',
              },
            ].map((item, index) => (
              <div key={index} className="card text-left">
                <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center mb-3">
                  <CheckCircle className="h-4 w-4 text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary-600 to-primary-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in">
            <h2 className="text-3xl font-bold text-white mb-4">
              准备好开始你的人生模拟了吗？
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              完全免费体验第一个游戏，感受AI人生模拟的魅力
            </p>
            <div className="space-y-4">
              <Link
                href="/create"
                className="inline-flex items-center justify-center px-8 py-3 text-lg font-semibold text-primary-600 bg-white rounded-md hover:bg-gray-50 transition-colors"
              >
                立即创建DNA档案
                <CheckCircle className="ml-2 h-5 w-5" />
              </Link>
              <div className="text-primary-100 text-sm">
                <p>✓ 免费创建第一个游戏</p>
                <p>✓ 完整的终局报告</p>
                <p>✓ 无需信用卡</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}