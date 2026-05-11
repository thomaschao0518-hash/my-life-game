/**
 * 创建管理员账号脚本
 * 运行: npx tsx scripts/create-admin.ts
 *
 * 需要在 .env.local 中设置:
 *   NEXT_PUBLIC_SUPABASE_URL
 *   SUPABASE_SERVICE_ROLE_KEY  (从 Supabase 控制台 Settings > API 获取)
 *
 * 如果没有 SUPABASE_SERVICE_ROLE_KEY，请在 Supabase 控制台
 * Authentication > Settings > Email Auth 中关闭"Confirm email"选项，
 * 然后重新运行此脚本。
 */

import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const ADMIN_EMAIL = 'aadmin@admin.com';
const ADMIN_PASSWORD = 'aadmin';
const ADMIN_NAME = 'aadmin';

async function createAdmin() {
  if (!supabaseUrl) {
    console.error('❌ NEXT_PUBLIC_SUPABASE_URL 未设置');
    process.exit(1);
  }

  if (serviceRoleKey) {
    // 使用 Admin API 创建用户（无需邮件确认）
    const adminClient = createClient(supabaseUrl, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    console.log('正在使用 Service Role Key 创建管理员账号...');
    const { data, error } = await adminClient.auth.admin.createUser({
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
      email_confirm: true,
      user_metadata: { name: ADMIN_NAME },
    });

    if (error) {
      if (error.message.includes('already been registered')) {
        console.log('✅ 管理员账号已存在，无需重复创建');
      } else {
        console.error('❌ 创建失败:', error.message);
        process.exit(1);
      }
    } else {
      console.log('✅ 管理员账号创建成功！');
      console.log(`   邮箱: ${ADMIN_EMAIL}`);
      console.log(`   密码: ${ADMIN_PASSWORD}`);
    }
  } else if (anonKey) {
    // 使用普通 signUp（需要在 Supabase 控制台关闭邮件确认）
    const client = createClient(supabaseUrl, anonKey);

    console.log('⚠️  未找到 SUPABASE_SERVICE_ROLE_KEY，尝试普通注册...');
    console.log('   请确保在 Supabase 控制台已关闭邮件确认功能');
    console.log('   (Authentication > Settings > Email Auth > Confirm email: 关闭)');

    const { error } = await client.auth.signUp({
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
      options: { data: { name: ADMIN_NAME } },
    });

    if (error) {
      if (error.message.includes('already registered')) {
        console.log('✅ 管理员账号已存在');
      } else {
        console.error('❌ 创建失败:', error.message);
        console.log('\n提示: 请在 .env.local 中添加 SUPABASE_SERVICE_ROLE_KEY 后重试');
        process.exit(1);
      }
    } else {
      console.log('✅ 管理员账号注册成功！（如开启了邮件确认，请检查收件箱）');
    }
  } else {
    console.error('❌ 未找到 Supabase 配置，请检查 .env.local');
    process.exit(1);
  }

  console.log('\n登录信息:');
  console.log(`  邮箱: ${ADMIN_EMAIL}`);
  console.log(`  密码: ${ADMIN_PASSWORD}`);
  console.log('\n访问 http://localhost:3000/auth/login 使用以上账号登录');
}

createAdmin();
