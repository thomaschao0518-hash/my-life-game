import Stripe from 'stripe';
import { supabase } from '@/supabase-client';

type PlanName = 'free' | 'basic' | 'pro' | 'unlimited';

/**
 * Map a Stripe price ID to an internal plan name using env vars.
 * Configure STRIPE_BASIC_PRICE_ID / STRIPE_PRO_PRICE_ID / STRIPE_UNLIMITED_PRICE_ID
 * in your environment. Falls back to 'basic' if the price ID is unrecognised.
 */
function resolvePlanFromPriceId(priceId: string | undefined): PlanName {
  if (!priceId) return 'basic';
  if (priceId === process.env.STRIPE_UNLIMITED_PRICE_ID) return 'unlimited';
  if (priceId === process.env.STRIPE_PRO_PRICE_ID) return 'pro';
  if (priceId === process.env.STRIPE_BASIC_PRICE_ID) return 'basic';
  return 'basic';
}

const PLAN_GAMES_LIMIT: Record<PlanName, number> = {
  free: 1,
  basic: 3,
  pro: 9999,
  unlimited: 9999,
};

/**
 * Stripe订阅管理客户端
 * 集成订阅、支付、用户管理功能
 */
export class StripeClient {
  private stripe: Stripe;
  
  constructor() {
    const secretKey = process.env.STRIPE_SECRET_KEY;
    if (!secretKey) {
      throw new Error('STRIPE_SECRET_KEY环境变量未设置');
    }
    this.stripe = new Stripe(secretKey, {
      apiVersion: '2024-12-18.acacia', // 使用最新稳定版本
    });
  }

  /**
   * 创建客户门户会话
   */
  async createCustomerPortalSession(customerId: string, returnUrl: string) {
    try {
      const session = await this.stripe.billingPortal.sessions.create({
        customer: customerId,
        return_url: returnUrl,
      });

      return { success: true, url: session.url };
    } catch (error) {
      console.error('创建客户门户会话失败:', error);
      return { success: false, error: '创建客户门户失败' };
    }
  }

  /**
   * 创建结账会话
   */
  async createCheckoutSession(
    customerId: string | null,
    priceId: string,
    successUrl: string,
    cancelUrl: string,
    planName: PlanName = 'basic'
  ) {
    try {
      const session = await this.stripe.checkout.sessions.create({
        customer: customerId || undefined,
        line_items: [
          {
            price: priceId,
            quantity: 1,
          },
        ],
        mode: 'subscription',
        success_url: `${successUrl}?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: cancelUrl,
        allow_promotion_codes: true,
        billing_address_collection: 'auto',
        metadata: {
          userId: customerId || 'anonymous',
          planName,
        },
      });

      return { success: true, sessionId: session.id, url: session.url };
    } catch (error) {
      console.error('创建结账会话失败:', error);
      return { success: false, error: '创建结账会话失败' };
    }
  }

  /**
   * 创建或更新Stripe客户
   */
  async createOrUpdateCustomer(userId: string, email: string, name?: string) {
    try {
      // 检查是否已有客户记录
      const { data: subscription } = await supabase
        .from('subscriptions')
        .select('stripe_customer_id')
        .eq('user_id', userId)
        .maybeSingle();

      if (subscription?.stripe_customer_id) {
        // 更新现有客户
        await this.stripe.customers.update(
          subscription.stripe_customer_id,
          { email, name, metadata: { userId } }
        );
        return { success: true, customerId: subscription.stripe_customer_id };
      } else {
        // 创建新客户
        const customer = await this.stripe.customers.create({
          email,
          name,
          metadata: { userId },
        });

        // 保存客户ID到数据库
        await supabase.from('subscriptions').upsert({
          user_id: userId,
          stripe_customer_id: customer.id,
          plan: 'free',
          status: 'active',
          games_used: 0,
          games_limit: 1,
          started_at: new Date().toISOString(),
        });

        return { success: true, customerId: customer.id };
      }
    } catch (error) {
      console.error('创建/更新Stripe客户失败:', error);
      return { success: false, error: '处理客户信息失败' };
    }
  }

  /**
   * 获取订阅计划列表
   */
  async getSubscriptionPlans() {
    try {
      const prices = await this.stripe.prices.list({
        active: true,
        type: 'recurring',
        expand: ['data.product'],
      });

      const plans = prices.data.map((price) => {
        const product = price.product as Stripe.Product;
        return {
          id: price.id,
          productId: product.id,
          name: product.name,
          description: product.description,
          amount: price.unit_amount! / 100, // 转换为实际金额
          currency: price.currency,
          interval: price.recurring?.interval,
          intervalCount: price.recurring?.interval_count,
          features: product.metadata?.features?.split(',') || [],
          trialDays: product.metadata?.trial_days
            ? parseInt(product.metadata.trial_days)
            : 0,
          mostPopular: product.metadata?.most_popular === 'true',
        };
      });

      // 按金额排序
      plans.sort((a, b) => a.amount - b.amount);

      return { success: true, plans };
    } catch (error) {
      console.error('获取订阅计划失败:', error);
      return { success: false, error: '获取订阅计划失败', plans: [] };
    }
  }

  /**
   * 验证订阅会话
   */
  async verifySubscriptionSession(sessionId: string) {
    try {
      const session = await this.stripe.checkout.sessions.retrieve(sessionId, {
        expand: ['subscription', 'customer'],
      });

      if (!session.customer) {
        return { success: false, error: '会话无关联客户' };
      }

      const customer = session.customer as Stripe.Customer;
      const subscription = session.subscription as Stripe.Subscription;

      return {
        success: true,
        session,
        customerId: customer.id,
        subscriptionId: subscription?.id,
        status: subscription?.status,
        planId: subscription?.items.data[0]?.price.id,
      };
    } catch (error) {
      console.error('验证订阅会话失败:', error);
      return { success: false, error: '验证订阅会话失败' };
    }
  }

  /**
   * 获取用户订阅状态
   */
  async getUserSubscription(userId: string) {
    try {
      // 从数据库获取用户订阅信息
      const { data: subscription, error } = await supabase
        .from('subscriptions')
        .select('*')
        .eq('user_id', userId)
        .single();

      if (error || !subscription) {
        return { success: false, error: '未找到订阅信息', hasActiveSubscription: false };
      }

      // 如果有Stripe订阅ID，获取详细信息
      if (subscription.stripe_subscription_id) {
        try {
          const stripeSubscription = await this.stripe.subscriptions.retrieve(
            subscription.stripe_subscription_id,
            { expand: ['items.data.price'] }
          );

          const currentPeriodEnd = new Date(stripeSubscription.current_period_end * 1000);
          const daysUntilRenewal = Math.ceil(
            (currentPeriodEnd.getTime() - Date.now()) / (1000 * 60 * 60 * 24)
          );

          return {
            success: true,
            hasActiveSubscription: stripeSubscription.status === 'active',
            subscription: {
              id: stripeSubscription.id,
              status: stripeSubscription.status,
              currentPeriodEnd,
              daysUntilRenewal,
              cancelAtPeriodEnd: stripeSubscription.cancel_at_period_end,
              plan: {
                name: stripeSubscription.items.data[0]?.price?.nickname || '标准计划',
                amount: stripeSubscription.items.data[0]?.price?.unit_amount! / 100,
                interval: stripeSubscription.items.data[0]?.price?.recurring?.interval,
              },
            },
            userSubscription: subscription,
          };
        } catch (stripeError) {
          console.error('获取Stripe订阅详情失败:', stripeError);
        }
      }

      // 返回数据库中的订阅信息
      return {
        success: true,
        hasActiveSubscription: subscription.status === 'active',
        subscription: null,
        userSubscription: subscription,
      };
    } catch (error) {
      console.error('获取用户订阅失败:', error);
      return { success: false, error: '获取订阅信息失败', hasActiveSubscription: false };
    }
  }

  /**
   * 取消订阅
   */
  async cancelSubscription(subscriptionId: string, cancelAtPeriodEnd = true) {
    try {
      const subscription = await this.stripe.subscriptions.update(subscriptionId, {
        cancel_at_period_end: cancelAtPeriodEnd,
      });

      // 更新数据库中的订阅状态
      await supabase
        .from('subscriptions')
        .update({
          status: cancelAtPeriodEnd ? 'canceling' : 'canceled',
          expires_at: new Date(subscription.current_period_end * 1000).toISOString(),
        })
        .eq('stripe_subscription_id', subscriptionId);

      return {
        success: true,
        canceled: cancelAtPeriodEnd ? 'at_period_end' : 'immediately',
        currentPeriodEnd: new Date(subscription.current_period_end * 1000),
      };
    } catch (error) {
      console.error('取消订阅失败:', error);
      return { success: false, error: '取消订阅失败' };
    }
  }

  /**
   * 恢复订阅
   */
  async resumeSubscription(subscriptionId: string) {
    try {
      const subscription = await this.stripe.subscriptions.update(subscriptionId, {
        cancel_at_period_end: false,
      });

      // 更新数据库中的订阅状态
      await supabase
        .from('subscriptions')
        .update({
          status: 'active',
        })
        .eq('stripe_subscription_id', subscriptionId);

      return { success: true, resumed: true };
    } catch (error) {
      console.error('恢复订阅失败:', error);
      return { success: false, error: '恢复订阅失败' };
    }
  }

  /**
   * 处理Webhook事件
   */
  async handleWebhookEvent(payload: string, signature: string) {
    try {
      const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
      if (!webhookSecret) {
        throw new Error('STRIPE_WEBHOOK_SECRET环境变量未设置');
      }

      const event = this.stripe.webhooks.constructEvent(
        payload,
        signature,
        webhookSecret
      );

      console.log(`处理Stripe Webhook事件: ${event.type}`);

      switch (event.type) {
        case 'customer.subscription.created':
        case 'customer.subscription.updated':
          await this.handleSubscriptionUpdated(event.data.object as Stripe.Subscription);
          break;

        case 'customer.subscription.deleted':
          await this.handleSubscriptionDeleted(event.data.object as Stripe.Subscription);
          break;

        case 'checkout.session.completed':
          await this.handleCheckoutSessionCompleted(event.data.object as Stripe.Checkout.Session);
          break;

        case 'invoice.payment_succeeded':
          await this.handlePaymentSucceeded(event.data.object as Stripe.Invoice);
          break;

        case 'invoice.payment_failed':
          await this.handlePaymentFailed(event.data.object as Stripe.Invoice);
          break;

        default:
          console.log(`未处理的Webhook事件类型: ${event.type}`);
      }

      return { success: true, handled: true };
    } catch (error) {
      console.error('处理Webhook事件失败:', error);
      return { success: false, error: 'Webhook验证失败' };
    }
  }

  /**
   * 处理订阅更新事件
   */
  private async handleSubscriptionUpdated(subscription: Stripe.Subscription) {
    try {
      const customerId = subscription.customer as string;

      const { data: userSubscription } = await supabase
        .from('subscriptions')
        .select('user_id')
        .eq('stripe_customer_id', customerId)
        .maybeSingle();

      if (userSubscription) {
        const priceId = subscription.items.data[0]?.price?.id;
        const planName = resolvePlanFromPriceId(priceId);

        await supabase
          .from('subscriptions')
          .update({
            stripe_subscription_id: subscription.id,
            status: subscription.status,
            plan: planName,
            games_limit: PLAN_GAMES_LIMIT[planName],
            expires_at: new Date(subscription.current_period_end * 1000).toISOString(),
          })
          .eq('user_id', userSubscription.user_id);
      }
    } catch (error) {
      console.error('处理订阅更新失败:', error);
    }
  }

  /**
   * 处理订阅删除事件
   */
  private async handleSubscriptionDeleted(subscription: Stripe.Subscription) {
    try {
      await supabase
        .from('subscriptions')
        .update({
          status: 'canceled',
          stripe_subscription_id: null,
          updated_at: new Date().toISOString(),
        })
        .eq('stripe_subscription_id', subscription.id);
    } catch (error) {
      console.error('处理订阅删除失败:', error);
    }
  }

  /**
   * 处理结账会话完成事件
   */
  private async handleCheckoutSessionCompleted(session: Stripe.Checkout.Session) {
    try {
      const customerId = session.customer as string;
      const subscriptionId = session.subscription as string;

      // 查找关联的用户
      const { data: userSubscription } = await supabase
        .from('subscriptions')
        .select('user_id')
        .eq('stripe_customer_id', customerId)
        .single();

      if (userSubscription) {
        // Prefer the planName we embedded in metadata at checkout time;
        // fall back to resolving from the price ID on the subscription.
        const subscription = session.subscription
          ? await this.stripe.subscriptions.retrieve(session.subscription as string)
          : null;
        const priceId = subscription?.items.data[0]?.price?.id;
        const planName = (session.metadata?.planName as PlanName | undefined)
          ?? resolvePlanFromPriceId(priceId);

        await supabase
          .from('subscriptions')
          .update({
            stripe_subscription_id: subscriptionId,
            status: 'active',
            plan: planName,
            games_limit: PLAN_GAMES_LIMIT[planName],
            started_at: new Date().toISOString(),
          })
          .eq('user_id', userSubscription.user_id);
      }
    } catch (error) {
      console.error('处理结账会话完成失败:', error);
    }
  }

  /**
   * 处理支付成功事件
   */
  private async handlePaymentSucceeded(invoice: Stripe.Invoice) {
    try {
      console.log(`支付成功: ${invoice.id}, 金额: ${invoice.amount_paid / 100}`);
      // 这里可以发送支付成功通知邮件
    } catch (error) {
      console.error('处理支付成功失败:', error);
    }
  }

  /**
   * 处理支付失败事件
   */
  private async handlePaymentFailed(invoice: Stripe.Invoice) {
    try {
      console.log(`支付失败: ${invoice.id}`);
      // 这里可以发送支付失败通知邮件，提醒用户更新支付方式
    } catch (error) {
      console.error('处理支付失败失败:', error);
    }
  }
}

// 单例实例
let stripeClientInstance: StripeClient | null = null;

export function getStripeClient(): StripeClient {
  if (!stripeClientInstance) {
    stripeClientInstance = new StripeClient();
  }
  return stripeClientInstance;
}