import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { AuthProvider } from '@/components/auth-provider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'My Life v4.3 - AI人生模拟游戏',
  description: '基于AI大语言模型的人生模拟与规划工具。体验选择的代价、时间的不可逆、运气的重要性，为真实人生提供决策参考。',
  keywords: ['人生模拟', 'AI游戏', '职业规划', '人生决策', 'Claude AI', 'My Life'],
  authors: [{ name: 'My Life Team' }],
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
  openGraph: {
    title: 'My Life v4.3 - AI人生模拟游戏',
    description: '基于AI大语言模型的人生模拟与规划工具',
    type: 'website',
    locale: 'zh_CN',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className="h-full">
      <body className={`${inter.className} h-full bg-gray-50 dark:bg-gray-900`}>
        <AuthProvider>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}