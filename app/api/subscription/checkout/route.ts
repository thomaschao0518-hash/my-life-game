import { NextRequest, NextResponse } from 'next/server';
import { getStripeClient } from '@/lib/stripe-client';
import { getCurrentUser } from '@/lib/auth';

type PlanName = 'free' | 'basic' | 'pro' | 'unlimited';

function resolvePlanFromPriceId(priceId: string): PlanName {
  if (priceId === process.env.STRIPE_UNLIMITED_PRICE_ID) return 'unlimited';
  if (priceId === process.env.STRIPE_PRO_PRICE_ID) return 'pro';
  if (priceId === process.env.STRIPE_BASIC_PRICE_ID) return 'basic';
  return 'basic';
}

export async function POST(request: NextRequest) {
  try {
    // 验证用户
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { error: '需要登录后才能订阅' },
        { status: 401 }
      );
    }

    // 解析请求数据
    const body = await request.json();
    const { priceId } = body;

    if (!priceId) {
      return NextResponse.json(
        { error: '需要提供价格ID' },
        { status: 400 }
      );
    }

    // 检查用户是否已有活跃订阅
    const stripeClient = getStripeClient();
    const subscriptionResult = await stripeClient.getUserSubscription(user.id);
    
    if (subscriptionResult.success && subscriptionResult.hasActiveSubscription) {
      return NextResponse.json(
        { error: '您已有活跃订阅，请前往账户管理页面' },
        { status: 400 }
      );
    }

    // 创建或更新Stripe客户
    const customerResult = await stripeClient.createOrUpdateCustomer(
      user.id,
      user.email!,
      user.user_metadata?.name || ''
    );

    if (!customerResult.success) {
      return NextResponse.json(
        { error: customerResult.error },
        { status: 500 }
      );
    }

    // 构建成功和取消URL
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || request.nextUrl.origin;
    const successUrl = `${baseUrl}/account/subscription/success`;
    const cancelUrl = `${baseUrl}/account/subscription`;

    // 创建结账会话
    const planName = resolvePlanFromPriceId(priceId);
    const sessionResult = await stripeClient.createCheckoutSession(
      customerResult.customerId!,
      priceId,
      successUrl,
      cancelUrl,
      planName
    );

    if (!sessionResult.success) {
      return NextResponse.json(
        { error: sessionResult.error },
        { status: 500 }
      );
    }

    // 返回结账会话URL
    return NextResponse.json({
      success: true,
      checkoutUrl: sessionResult.url,
      sessionId: sessionResult.sessionId,
    });

  } catch (error) {
    console.error('创建结账会话失败:', error);
    
    return NextResponse.json(
      { 
        error: '创建结账会话失败',
        details: error instanceof Error ? error.message : '未知错误'
      },
      { status: 500 }
    );
  }
}