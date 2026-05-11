'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  User, 
  Mail, 
  Key, 
  Shield, 
  Bell, 
  Globe, 
  Save, 
  LogOut,
  Loader2,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import { useAuth } from '@/components/auth-provider';

export default function AccountSettingsPage() {
  const router = useRouter();
  const { user, signOut } = useAuth();
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  
  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    pushNotifications: true,
    language: 'zh-CN',
    theme: 'system',
  });

  useEffect(() => {
    if (user) {
      // 加载用户数据
      setFormData({
        name: user.user_metadata?.name || '',
        email: user.email || '',
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      });
      setLoading(false);
    }
  }, [user]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (e.target.type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setPreferences(prev => ({
        ...prev,
        [name]: checked,
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(null);

    try {
      // 这里应该调用更新用户信息的API
      const response = await fetch('/api/user/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setSuccess('个人信息已更新');
        setTimeout(() => setSuccess(null), 3000);
      } else {
        setError(data.error || '更新失败');
      }
    } catch (err) {
      console.error('保存个人信息失败:', err);
      setError('保存失败，请稍后重试');
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.newPassword !== formData.confirmPassword) {
      setError('新密码和确认密码不一致');
      return;
    }
    
    if (formData.newPassword.length < 6) {
      setError('新密码至少需要6个字符');
      return;
    }

    setSaving(true);
    setError(null);
    setSuccess(null);

    try {
      // 这里应该调用更改密码的API
      const response = await fetch('/api/user/password', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentPassword: formData.currentPassword,
          newPassword: formData.newPassword,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setSuccess('密码已更新');
        setFormData(prev => ({
          ...prev,
          currentPassword: '',
          newPassword: '',
          confirmPassword: '',
        }));
        setTimeout(() => setSuccess(null), 3000);
      } else {
        setError(data.error || '密码更新失败');
      }
    } catch (err) {
      console.error('更改密码失败:', err);
      setError('更改密码失败，请稍后重试');
    } finally {
      setSaving(false);
    }
  };

  const handleSavePreferences = async () => {
    setSaving(true);
    setError(null);
    setSuccess(null);

    try {
      // 这里应该调用保存偏好的API
      const response = await fetch('/api/user/preferences', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(preferences),
      });

      const data = await response.json();

      if (data.success) {
        setSuccess('偏好设置已保存');
        setTimeout(() => setSuccess(null), 3000);
      } else {
        setError(data.error || '保存失败');
      }
    } catch (err) {
      console.error('保存偏好设置失败:', err);
      setError('保存失败，请稍后重试');
    } finally {
      setSaving(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      router.push('/auth/login');
    } catch (err) {
      console.error('登出失败:', err);
      setError('登出失败');
    }
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center">
            <Loader2 className="w-12 h-12 animate-spin text-blue-500 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-slate-700 dark:text-slate-300">
              加载账户信息...
            </h2>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* 页面标题 */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
            账户设置
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            管理你的个人资料、安全设置和偏好
          </p>
        </div>

        {/* 状态提示 */}
        {error && (
          <div className="mb-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4">
            <div className="flex items-center">
              <AlertCircle className="w-5 h-5 text-red-500 dark:text-red-400 mr-2" />
              <span className="text-red-700 dark:text-red-300">{error}</span>
            </div>
          </div>
        )}

        {success && (
          <div className="mb-6 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-xl p-4">
            <div className="flex items-center">
              <CheckCircle className="w-5 h-5 text-emerald-500 dark:text-emerald-400 mr-2" />
              <span className="text-emerald-700 dark:text-emerald-300">{success}</span>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 侧边栏导航 */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 border border-slate-200 dark:border-slate-700 sticky top-6">
              <div className="space-y-2">
                <button
                  onClick={() => document.getElementById('profile')?.scrollIntoView({ behavior: 'smooth' })}
                  className="w-full text-left px-4 py-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors flex items-center"
                >
                  <User className="w-5 h-5 mr-3 text-slate-500 dark:text-slate-400" />
                  <span className="font-medium text-slate-800 dark:text-slate-200">个人资料</span>
                </button>
                
                <button
                  onClick={() => document.getElementById('security')?.scrollIntoView({ behavior: 'smooth' })}
                  className="w-full text-left px-4 py-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors flex items-center"
                >
                  <Shield className="w-5 h-5 mr-3 text-slate-500 dark:text-slate-400" />
                  <span className="font-medium text-slate-800 dark:text-slate-200">安全设置</span>
                </button>
                
                <button
                  onClick={() => document.getElementById('preferences')?.scrollIntoView({ behavior: 'smooth' })}
                  className="w-full text-left px-4 py-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors flex items-center"
                >
                  <Bell className="w-5 h-5 mr-3 text-slate-500 dark:text-slate-400" />
                  <span className="font-medium text-slate-800 dark:text-slate-200">偏好设置</span>
                </button>
                
                <div className="pt-4 border-t border-slate-200 dark:border-slate-700 mt-4">
                  <button
                    onClick={handleSignOut}
                    className="w-full text-left px-4 py-3 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors flex items-center text-red-600 dark:text-red-400"
                  >
                    <LogOut className="w-5 h-5 mr-3" />
                    <span className="font-medium">退出登录</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 主内容区 */}
          <div className="lg:col-span-2 space-y-8">
            {/* 个人资料 */}
            <div id="profile" className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8 border border-slate-200 dark:border-slate-700">
              <div className="flex items-center mb-6">
                <User className="w-6 h-6 text-blue-500 mr-3" />
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">个人资料</h2>
              </div>

              <form onSubmit={handleSaveProfile} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    昵称
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 pl-12 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      placeholder="输入你的昵称"
                    />
                    <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    邮箱地址
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 pl-12 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      placeholder="输入你的邮箱"
                    />
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                  </div>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                    更改邮箱后需要重新验证
                  </p>
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white font-medium rounded-lg transition-all duration-200 hover:shadow-lg flex items-center"
                  >
                    {saving ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin mr-2" />
                        保存中...
                      </>
                    ) : (
                      <>
                        <Save className="w-5 h-5 mr-2" />
                        保存更改
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>

            {/* 安全设置 */}
            <div id="security" className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8 border border-slate-200 dark:border-slate-700">
              <div className="flex items-center mb-6">
                <Shield className="w-6 h-6 text-emerald-500 mr-3" />
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">安全设置</h2>
              </div>

              <form onSubmit={handleChangePassword} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    当前密码
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      name="currentPassword"
                      value={formData.currentPassword}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 pl-12 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      placeholder="输入当前密码"
                    />
                    <Key className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    新密码
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      name="newPassword"
                      value={formData.newPassword}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 pl-12 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      placeholder="输入新密码"
                    />
                    <Key className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                  </div>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                    至少6个字符，推荐使用大小写字母和数字组合
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    确认新密码
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 pl-12 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      placeholder="再次输入新密码"
                    />
                    <Key className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                  </div>
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white font-medium rounded-lg transition-all duration-200 hover:shadow-lg flex items-center"
                  >
                    {saving ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin mr-2" />
                        更新中...
                      </>
                    ) : (
                      <>
                        <Save className="w-5 h-5 mr-2" />
                        更改密码
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>

            {/* 偏好设置 */}
            <div id="preferences" className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8 border border-slate-200 dark:border-slate-700">
              <div className="flex items-center mb-6">
                <Bell className="w-6 h-6 text-purple-500 mr-3" />
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">偏好设置</h2>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-4">
                    通知设置
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-slate-700 dark:text-slate-300">邮箱通知</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          接收游戏进展、订阅更新等重要通知
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          name="emailNotifications"
                          checked={preferences.emailNotifications}
                          onChange={handleInputChange}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-slate-200 dark:bg-slate-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-slate-700 dark:text-slate-300">推送通知</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          接收实时游戏通知和提醒
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          name="pushNotifications"
                          checked={preferences.pushNotifications}
                          onChange={handleInputChange}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-slate-200 dark:bg-slate-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-4">
                    显示设置
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        语言
                      </label>
                      <select
                        name="language"
                        value={preferences.language}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      >
                        <option value="zh-CN">简体中文</option>
                        <option value="en-US">English</option>
                        <option value="ja-JP">日本語</option>
                        <option value="ko-KR">한국어</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        主题模式
                      </label>
                      <select
                        name="theme"
                        value={preferences.theme}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      >
                        <option value="system">跟随系统</option>
                        <option value="light">浅色模式</option>
                        <option value="dark">深色模式</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <button
                    onClick={handleSavePreferences}
                    disabled={saving}
                    className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-medium rounded-lg transition-all duration-200 hover:shadow-lg flex items-center"
                  >
                    {saving ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin mr-2" />
                        保存中...
                      </>
                    ) : (
                      <>
                        <Save className="w-5 h-5 mr-2" />
                        保存偏好
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 账户信息 */}
        <div className="mt-8 bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8 border border-slate-200 dark:border-slate-700">
          <h3 className="font-bold text-slate-900 dark:text-white mb-4">账户信息</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">账户ID</p>
              <p className="font-mono text-slate-800 dark:text-slate-300">{user.id}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">创建时间</p>
              <p className="text-slate-800 dark:text-slate-300">
                {new Date(user.created_at).toLocaleDateString('zh-CN')}
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">最后登录</p>
              <p className="text-slate-800 dark:text-slate-300">
                {user.last_sign_in_at 
                  ? new Date(user.last_sign_in_at).toLocaleString('zh-CN')
                  : '从未登录'}
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">邮箱验证</p>
              <div className="flex items-center">
                {user.email_confirmed_at ? (
                  <>
                    <CheckCircle className="w-5 h-5 text-emerald-500 mr-2" />
                    <span className="text-emerald-600 dark:text-emerald-400">已验证</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-5 h-5 text-amber-500 mr-2" />
                    <span className="text-amber-600 dark:text-amber-400">未验证</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}