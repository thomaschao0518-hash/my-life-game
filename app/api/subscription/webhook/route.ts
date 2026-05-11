import { NextRequest, NextResponse } from 'next/server';
import { getStripeClient } from '@/lib/stripe-client';

export async function POST(request: NextRequest) {
  try {
    // 读取原始请求体
    const payload = await request.text();
    const signature = request.headers.get('stripe-signature');

    if (!signature) {
      return NextResponse.json(
        { error: '缺少Stripe签名' },
        { status: 400 }
      );
    }

    // 处理Webhook事件
    const stripeClient = getStripeClient();
    const result = await stripeClient.handleWebhookEvent(payload, signature);

    if (!result.success) {
      console.error('Webhook处理失败:', result.error);
      return NextResponse.json(
        { error: result.error },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Webhook事件处理成功',
    });

  } catch (error) {
    console.error('Webhook处理异常:', error);
    
    // 返回200状态码，避免Stripe重试
    return NextResponse.json(
      { 
        error: 'Webhook处理异常',
        details: error instanceof Error ? error.message : '未知错误'
      },
      { status: 200 }
    );
  }
}