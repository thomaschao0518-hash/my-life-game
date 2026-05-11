import { NextRequest, NextResponse } from 'next/server';
import { getStripeClient } from '@/lib/stripe-client';
import { getCurrentUser } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    // 检查用户是否登录（可选，计划列表可以公开访问）
    const user = await getCurrentUser();
    
    // 获取订阅计划
    const stripeClient = getStripeClient();
    const plansResult = await stripeClient.getSubscriptionPlans();
    
    if (!plansResult.success) {
      return NextResponse.json(
        { error: plansResult.error },
        { status: 500 }
      );
    }
    
    // 定义默认计划（如果Stripe没有配置计划）
    const defaultPlans = [
      {
        id: 'free',
        productId: 'prod_free',
        name: '免费版',
        description: '基础功能体验',
        amount: 0,
        currency: 'usd',
        interval: 'month',
        intervalCount: 1,
        features: [
          '创建1个人生模拟游戏',
          '基础AI叙事体验',
          '6维属性系统',
          '基础决策选项',
          '游戏保存功能',
        ],
        trialDays: 0,
        mostPopular: false,
      },
      {
        id: 'basic',
        productId: 'prod_basic',
        name: '基础版',
        description: '完整的游戏体验',
        amount: 9.99,
        currency: 'usd',
        interval: 'month',
        intervalCount: 1,
        features: [
          '创建3个人生模拟游戏',
          '完整AI叙事体验',
          '6维属性系统 + 人格分析',
          '丰富决策选项',
          '游戏保存和加载',
          '基础报告导出',
          '优先客服支持',
        ],
        trialDays: 7,
        mostPopular: true,
      },
      {
        id: 'pro',
        productId: 'prod_pro',
        name: '专业版',
        description: '深度分析和多游戏管理',
        amount: 19.99,
        currency: 'usd',
        interval: 'month',
        intervalCount: 1,
        features: [
          '无限人生模拟游戏',
          '高级AI叙事体验',
          '6维属性 + 人格分析 + 天赋系统',
          '丰富决策选项 + 历史回顾',
          '游戏保存、加载和分享',
          'Word+PDF报告导出',
          '决策对比分析',
          '优先级客服支持',
          '新功能优先体验',
        ],
        trialDays: 14,
        mostPopular: false,
      },
    ];
    
    // 如果Stripe没有返回计划，使用默认计划
    const plans = plansResult.plans.length > 0 ? plansResult.plans : defaultPlans;
    
    // 根据用户当前订阅状态过滤计划
    let filteredPlans = plans;
    if (user) {
      const subscriptionResult = await stripeClient.getUserSubscription(user.id);
      if (subscriptionResult.success && subscriptionResult.hasActiveSubscription) {
        // 有活跃订阅的用户只看到升级选项
        filteredPlans = plans.filter(plan => plan.amount > 0);
      }
    }
    
    return NextResponse.json({
      success: true,
      plans: filteredPlans,
      userHasSubscription: user ? await stripeClient.getUserSubscription(user.id).then(res => res.hasActiveSubscription) : false,
    });
    
  } catch (error) {
    console.error('获取订阅计划失败:', error);
    
    return NextResponse.json(
      { 
        error: '获取订阅计划失败',
        details: error instanceof Error ? error.message : '未知错误'
      },
      { status: 500 }
    );
  }
}