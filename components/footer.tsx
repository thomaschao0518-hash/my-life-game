import Link from 'next/link';
import { 
  Heart, 
  Github, 
  Twitter, 
  Mail,
  Globe,
  Shield,
  BookOpen
} from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* 品牌信息 */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-600 to-primary-400 flex items-center justify-center">
                <span className="text-white font-bold text-sm">ML</span>
              </div>
              <span className="text-lg font-bold text-gray-900 dark:text-white">
                My Life <span className="text-primary-600">v4.3</span>
              </span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              基于AI大语言模型的人生模拟与规划工具。
              体验选择的代价、时间的不可逆、运气的重要性。
            </p>
            <div className="flex space-x-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
              >
                <Github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
              >
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </a>
              <a
                href="mailto:contact@mylife.com"
                className="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
              >
                <Mail className="h-5 w-5" />
                <span className="sr-only">邮箱</span>
              </a>
            </div>
          </div>

          {/* 产品链接 */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white tracking-wider uppercase mb-4">
              产品
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/features"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                >
                  功能特色
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                >
                  定价方案
                </Link>
              </li>
              <li>
                <Link
                  href="/docs"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                >
                  使用文档
                </Link>
              </li>
              <li>
                <Link
                  href="/changelog"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                >
                  更新日志
                </Link>
              </li>
            </ul>
          </div>

          {/* 法律条款 */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white tracking-wider uppercase mb-4">
              法律
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/privacy"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                >
                  <Shield className="inline mr-2 h-4 w-4" />
                  隐私政策
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                >
                  <BookOpen className="inline mr-2 h-4 w-4" />
                  服务条款
                </Link>
              </li>
              <li>
                <Link
                  href="/cookies"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                >
                  Cookie政策
                </Link>
              </li>
              <li>
                <Link
                  href="/security"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                >
                  安全声明
                </Link>
              </li>
            </ul>
          </div>

          {/* 联系信息 */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white tracking-wider uppercase mb-4">
              联系我们
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:support@mylife.com"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                >
                  <Mail className="inline mr-2 h-4 w-4" />
                  技术支持
                </a>
              </li>
              <li>
                <a
                  href="mailto:business@mylife.com"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                >
                  商业合作
                </a>
              </li>
              <li>
                <a
                  href="/feedback"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                >
                  意见反馈
                </a>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                >
                  <Globe className="inline mr-2 h-4 w-4" />
                  关于我们
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* 底部版权信息 */}
        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              © {currentYear} My Life Team. 保留所有权利。
            </p>
            <div className="mt-4 md:mt-0 flex items-center text-sm text-gray-600 dark:text-gray-400">
              <Heart className="h-4 w-4 text-red-500 mr-1" />
              <span>
                由 AI 驱动 · 为人生导航
              </span>
            </div>
          </div>
          <div className="mt-4 text-xs text-gray-500 dark:text-gray-500 text-center">
            <p>
              My Life v4.3 是一个人生模拟工具，结果仅供参考娱乐。
              不构成真实人生建议，实际决策请结合现实情况。
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}