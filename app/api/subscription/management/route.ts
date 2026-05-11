import { NextRequest, NextResponse } from 'next/server';
import { getStripeClient } from '@/lib/stripe-client';
import { getCurrentUser } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    // 验证用户
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { error: '需要登录后才能管理订阅' },
        { status: 401 }
      );
    }

    // 获取用户订阅信息
    const stripeClient = getStripeClient();
    const subscriptionResult = await stripeClient.getUserSubscription(user.id);
    
    if (!subscriptionResult.success) {
      return NextResponse.json(
        { error: subscriptionResult.error },
        { status: 500 }
      );
    }

    // 构建客户门户URL（如果有活跃订阅）
    let portalUrl = null;
    if (subscriptionResult.hasActiveSubscription && subscriptionResult.subscription) {
      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || request.nextUrl.origin;
      const portalResult = await stripeClient.createCustomerPortalSession(
        subscriptionResult.userSubscription?.stripe_customer_id || '',
        `${baseUrl}/account/subscription`
      );
      
      if (portalResult.success) {
        portalUrl = portalResult.url;
      }
    }

    return NextResponse.json({
      success: true,
      hasActiveSubscription: subscriptionResult.hasActiveSubscription,
      subscription: subscriptionResult.subscription,
      portalUrl,
      userSubscription: subscriptionResult.userSubscription,
    });

  } catch (error) {
    console.error('获取订阅管理信息失败:', error);
    
    return NextResponse.json(
      { 
        error: '获取订阅管理信息失败',
        details: error instanceof Error ? error.message : '未知错误'
      },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    // 验证用户
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { error: '需要登录后才能管理订阅' },
        { status: 401 }
      );
    }

    // 解析请求数据
    const body = await request.json();
    const { action } = body;

    if (!action) {
      return NextResponse.json(
        { error: '需要提供操作类型' },
        { status: 400 }
      );
    }

    // 获取用户订阅信息
    const stripeClient = getStripeClient();
    const subscriptionResult = await stripeClient.getUserSubscription(user.id);
    
    if (!subscriptionResult.success || !subscriptionResult.hasActiveSubscription) {
      return NextResponse.json(
        { error: '没有找到活跃订阅' },
        { status: 400 }
      );
    }

    if (!subscriptionResult.subscription?.id) {
      return NextResponse.json(
        { error: '订阅信息不完整' },
        { status: 400 }
      );
    }

    let result;
    switch (action) {
      case 'cancel':
        result = await stripeClient.cancelSubscription(
          subscriptionResult.subscription.id,
          true // 在周期结束时取消
        );
        break;
        
      case 'cancel_immediately':
        result = await stripeClient.cancelSubscription(
          subscriptionResult.subscription.id,
          false // 立即取消
        );
        break;
        
      case 'resume':
        result = await stripeClient.resumeSubscription(
          subscriptionResult.subscription.id
        );
        break;
        
      default:
        return NextResponse.json(
          { error: '不支持的操作类型' },
          { status: 400 }
        );
    }

    if (!result.success) {
      return NextResponse.json(
        { error: result.error },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: `订阅${action === 'cancel' ? '已安排取消' : action === 'resume' ? '已恢复' : '已立即取消'}`,
      details: result,
    });

  } catch (error) {
    console.error('更新订阅状态失败:', error);
    
    return NextResponse.json(
      { 
        error: '更新订阅状态失败',
        details: error instanceof Error ? error.message : '未知错误'
      },
      { status: 500 }
    );
  }
}