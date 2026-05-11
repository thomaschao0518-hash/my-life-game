import '@testing-library/jest-dom';

// 模拟环境变量
process.env.NEXT_PUBLIC_SUPABASE_URL = 'http://localhost:54321';
process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'test-key';
process.env.ANTHROPIC_API_KEY = 'test-api-key';

// 全局测试配置
beforeAll(() => {
  // 设置全局模拟
  global.fetch = jest.fn();
});

afterEach(() => {
  // 清理模拟
  jest.clearAllMocks();
});

afterAll(() => {
  // 清理资源
});