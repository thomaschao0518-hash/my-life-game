#!/usr/bin/env tsx
/**
 * 数据库种子数据脚本
 * 用于添加测试数据或初始化数据
 */

import { supabase } from '../supabase-client';

async function seedDatabase() {
  console.log('开始初始化数据库种子数据...');

  try {
    // 这里可以添加测试用户、游戏档案等
    // 注意：实际项目中应该通过界面创建数据
    
    console.log('数据库种子数据初始化完成！');
    console.log('');
    console.log('下一步：');
    console.log('1. 在Supabase控制台中确认表已创建');
    console.log('2. 运行 npm run dev 启动开发服务器');
    console.log('3. 通过界面创建第一个用户和游戏档案');
    
  } catch (error) {
    console.error('数据库种子数据初始化失败:', error);
    process.exit(1);
  }
}

// 运行种子脚本
seedDatabase();