'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  User,
  Calendar,
  BookOpen,
  Brain,
  Home,
  Target,
  GraduationCap,
  TrendingUp,
  ArrowLeft,
  Save,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import { DNAForm } from '@/components/dna-form';
import { useAuth } from '@/components/auth-provider';

export default function CreatePage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [isCreating, setIsCreating] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [formData, setFormData] = useState({
    playerName: '',
    birthYear: 1990,
    note: '',
    dna: {
      interests: [] as ('R'|'I'|'A'|'S'|'E'|'C')[],
      cognitiveStyle: 'B' as 'A'|'B'|'C'|'D',
      academics: {
        math: 50,
        science: 50,
        chinese: 50,
        english: 50,
        history: 50,
      },
      familyResources: {
        wealth: 50,
        connections: 50,
        education: 50,
      },
      gaokaoScore: 575,
      gaokaoTotal: 750,
      lifeGoal: 'C' as 'A'|'B'|'C'|'D'|'E',
    },
  });

  const steps = [
    { number: 1, title: '基本信息', icon: User, description: '填写姓名和出生年份' },
    { number: 2, title: 'DNA档案', icon: Brain, description: '构建你的个人特征' },
    { number: 3, title: '学科能力', icon: BookOpen, description: '评估各项学科能力' },
    { number: 4, title: '家庭背景', icon: Home, description: '填写家庭资源情况' },
    { number: 5, title: '高考成绩', icon: GraduationCap, description: '输入高考相关信息' },
    { number: 6, title: '人生目标', icon: Target, description: '选择人生追求方向' },
    { number: 7, title: '确认创建', icon: CheckCircle, description: '确认并开始游戏' },
  ];

  const handleInputChange = (field: string, value: any) => {
    // Clear the relevant validation error when the user edits a field
    const errorKey =
      field === 'playerName' ? 'playerName' :
      field === 'dna.interests' ? 'interests' :
      (field === 'dna.gaokaoScore' || field === 'dna.gaokaoTotal') ? 'gaokaoScore' :
      null;
    if (errorKey) {
      setErrors(prev => { const next = { ...prev }; delete next[errorKey]; return next; });
    }

    if (field.startsWith('dna.')) {
      const rest = field.slice(4);
      const dotIdx = rest.indexOf('.');
      if (dotIdx !== -1) {
        const parent = rest.slice(0, dotIdx);
        const child = rest.slice(dotIdx + 1);
        setFormData(prev => ({
          ...prev,
          dna: {
            ...prev.dna,
            [parent]: {
              ...(prev.dna[parent as keyof typeof prev.dna] as object),
              [child]: value,
            },
          },
        }));
      } else {
        setFormData(prev => ({
          ...prev,
          dna: {
            ...prev.dna,
            [rest]: value,
          },
        }));
      }
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value,
      }));
    }
  };

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      const name = formData.playerName.trim();
      if (!name) {
        newErrors.playerName = '请输入玩家姓名';
      } else if (name.length > 20) {
        newErrors.playerName = '姓名不能超过 20 个字符';
      }
    }

    if (step === 2) {
      if (formData.dna.interests.length === 0) {
        newErrors.interests = '请至少选择一个兴趣方向';
      }
    }

    if (step === 5) {
      const { gaokaoScore, gaokaoTotal } = formData.dna;
      if (gaokaoScore < 0) {
        newErrors.gaokaoScore = '高考分数不能为负数';
      } else if (gaokaoScore > gaokaoTotal) {
        newErrors.gaokaoScore = `高考分数不能超过满分（${gaokaoTotal} 分）`;
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(steps.length, prev + 1));
    }
  };

  const handleCreateGame = async () => {
    if (!user) {
      router.push('/auth/login?redirect=/create');
      return;
    }

    try {
      setIsCreating(true);
      setSubmitError('');

      const response = await fetch('/api/game/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        router.push(`/game/${data.game.id}`);
      } else {
        throw new Error(data.error || '创建游戏失败');
      }
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : '创建游戏失败，请稍后重试');
    } finally {
      setIsCreating(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="loading-spinner w-12 h-12 border-4 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 返回按钮 */}
        <button
          onClick={() => router.back()}
          className="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          返回
        </button>

        {/* 标题区域 */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            创建 DNA 档案
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            构建你的虚拟人生起点。这些信息将决定你的初始条件、天赋和人生路径。
          </p>
        </div>

        {/* 进度条和步骤指示器 */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            {steps.map((step) => (
              <div
                key={step.number}
                className={`flex flex-col items-center flex-1 ${step.number <= currentStep ? 'text-primary-600 dark:text-primary-400' : 'text-gray-400'}`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                  step.number < currentStep
                    ? 'bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400'
                    : step.number === currentStep
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-400'
                }`}>
                  {step.number < currentStep ? (
                    <CheckCircle className="h-5 w-5" />
                  ) : (
                    <step.icon className="h-5 w-5" />
                  )}
                </div>
                <span className="text-sm font-medium">{step.title}</span>
              </div>
            ))}
          </div>
          <div className="progress-bar">
            <div
              className="progress-fill bg-primary-600"
              style={{ width: `${(currentStep / steps.length) * 100}%` }}
            />
          </div>
        </div>

        {/* 表单内容 */}
        <div className="card">
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="section-title">
                  <User className="inline mr-2 h-5 w-5" />
                  基本信息
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  填写你的基本信息，这将作为游戏存档的标识。
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="label">
                    玩家姓名
                  </label>
                  <input
                    type="text"
                    value={formData.playerName}
                    onChange={(e) => handleInputChange('playerName', e.target.value)}
                    className={`input-field ${errors.playerName ? 'border-red-500 dark:border-red-500' : ''}`}
                    placeholder="请输入你的姓名"
                    maxLength={20}
                  />
                  {errors.playerName ? (
                    <p className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1 flex-shrink-0" />
                      {errors.playerName}
                    </p>
                  ) : (
                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                      这将是你在游戏中的名字（最多 20 个字符）
                    </p>
                  )}
                </div>

                <div>
                  <label className="label">
                    出生年份
                  </label>
                  <div className="flex items-center space-x-4">
                    <input
                      type="range"
                      min="1950"
                      max="2005"
                      value={formData.birthYear}
                      onChange={(e) => handleInputChange('birthYear', parseInt(e.target.value))}
                      className="flex-1"
                    />
                    <span className="text-lg font-semibold text-gray-900 dark:text-white w-16">
                      {formData.birthYear}年
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-2">
                    <span>1950</span>
                    <span>1975</span>
                    <span>2000</span>
                    <span>2005</span>
                  </div>
                  <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                    决定游戏的时代背景和关键历史事件
                  </p>
                </div>
              </div>

              <div>
                <label className="label">
                  游戏备注（可选）
                </label>
                <textarea
                  value={formData.note}
                  onChange={(e) => handleInputChange('note', e.target.value)}
                  className="input-field min-h-[100px]"
                  placeholder="可以记录这次游戏的目标或特殊设定..."
                  rows={3}
                />
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <>
              {errors.interests && (
                <div className="mb-4 rounded-md bg-red-50 dark:bg-red-900/20 p-3 flex items-center">
                  <AlertCircle className="h-5 w-5 text-red-500 dark:text-red-400 mr-2 flex-shrink-0" />
                  <p className="text-sm text-red-700 dark:text-red-300">{errors.interests}</p>
                </div>
              )}
              <DNAForm
                formData={formData}
                onFormChange={handleInputChange}
                currentStep={currentStep}
              />
            </>
          )}

          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="section-title">
                  <BookOpen className="inline mr-2 h-5 w-5" />
                  学科能力评估
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  评估你在各个学科的能力水平（0-100分），这将影响你的学习和职业发展。
                </p>
              </div>

              {Object.entries(formData.dna.academics).map(([subject, value]) => {
                const subjectNames: Record<string, string> = {
                  math: '数学',
                  science: '理化',
                  chinese: '语文',
                  english: '外语',
                  history: '历史政治',
                };

                return (
                  <div key={subject} className="space-y-2">
                    <div className="flex justify-between">
                      <label className="label">
                        {subjectNames[subject]}
                      </label>
                      <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">
                        {value}分
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={value}
                      onChange={(e) => handleInputChange(`dna.academics.${subject}`, parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                      <span>基础薄弱</span>
                      <span>普通水平</span>
                      <span>优秀突出</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-6">
              <div>
                <h2 className="section-title">
                  <Home className="inline mr-2 h-5 w-5" />
                  家庭背景资源
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  评估你的家庭在三个维度上的资源情况，这会影响你的起点和发展机会。
                </p>
              </div>

              {Object.entries(formData.dna.familyResources).map(([resource, value]) => {
                const resourceNames: Record<string, string> = {
                  wealth: '家庭财富',
                  connections: '社会关系',
                  education: '教育重视度',
                };

                const descriptions: Record<string, string> = {
                  wealth: '影响你的初始财富和物质条件',
                  connections: '影响你的人脉资源和机会获取',
                  education: '影响你的学习环境和教育投入',
                };

                return (
                  <div key={resource} className="space-y-2">
                    <div className="flex justify-between">
                      <div>
                        <label className="label">
                          {resourceNames[resource]}
                        </label>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {descriptions[resource]}
                        </p>
                      </div>
                      <span className="text-lg font-semibold text-primary-600 dark:text-primary-400">
                        {value}分
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={value}
                      onChange={(e) => handleInputChange(`dna.familyResources.${resource}`, parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                      <span>较低</span>
                      <span>中等</span>
                      <span>较高</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {currentStep === 5 && (
            <div className="space-y-6">
              <div>
                <h2 className="section-title">
                  <GraduationCap className="inline mr-2 h-5 w-5" />
                  高考成绩信息
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  填写你的高考成绩信息，这将决定你的大学选择和职业起点。
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="label">
                    高考总分
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="900"
                    value={formData.dna.gaokaoScore}
                    onChange={(e) => handleInputChange('dna.gaokaoScore', parseInt(e.target.value) || 0)}
                    className={`input-field ${errors.gaokaoScore ? 'border-red-500 dark:border-red-500' : ''}`}
                    placeholder="例如：575"
                  />
                  {errors.gaokaoScore ? (
                    <p className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1 flex-shrink-0" />
                      {errors.gaokaoScore}
                    </p>
                  ) : (
                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                      你的实际高考分数
                    </p>
                  )}
                </div>

                <div>
                  <label className="label">
                    满分标准
                  </label>
                  <select
                    value={formData.dna.gaokaoTotal}
                    onChange={(e) => handleInputChange('dna.gaokaoTotal', parseInt(e.target.value))}
                    className="input-field"
                  >
                    <option value="750">750分（标准）</option>
                    <option value="710">710分（上海）</option>
                    <option value="480">480分（江苏）</option>
                    <option value="810">810分（海南）</option>
                  </select>
                  <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                    根据你的省份选择满分标准
                  </p>
                </div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <div className="flex">
                  <AlertCircle className="h-5 w-5 text-blue-500 dark:text-blue-400 mr-3 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-blue-800 dark:text-blue-300">
                      根据你的出生年份 {formData.birthYear}，你的高考年份为 {formData.birthYear + 18} 年。
                      系统将根据该年份的录取情况和院校信息为你推荐合适的志愿。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentStep === 6 && (
            <div className="space-y-6">
              <div>
                <h2 className="section-title">
                  <Target className="inline mr-2 h-5 w-5" />
                  人生目标选择
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  选择你最看重的人生目标，这将影响你在游戏中的决策倾向和幸福感来源。
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { value: 'A', label: '权力', description: '追求影响力、领导力和社会地位', icon: TrendingUp },
                  { value: 'B', label: '财富', description: '追求物质积累和财务自由', icon: TrendingUp },
                  { value: 'C', label: '自由', description: '追求时间自由和选择自由', icon: TrendingUp },
                  { value: 'D', label: '创造', description: '追求创新、艺术和发明创造', icon: TrendingUp },
                  { value: 'E', label: '安稳', description: '追求稳定、安全和平衡的生活', icon: TrendingUp },
                ].map((goal) => {
                  const Icon = goal.icon;
                  return (
                    <button
                      key={goal.value}
                      type="button"
                      onClick={() => handleInputChange('dna.lifeGoal', goal.value)}
                      className={`p-4 rounded-lg border-2 text-left transition-all ${
                        formData.dna.lifeGoal === goal.value
                          ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/20'
                          : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                      }`}
                    >
                      <div className="flex items-start">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-3 ${
                          formData.dna.lifeGoal === goal.value
                            ? 'bg-primary-100 dark:bg-primary-900'
                            : 'bg-gray-100 dark:bg-gray-800'
                        }`}>
                          <Icon className={`h-5 w-5 ${
                            formData.dna.lifeGoal === goal.value
                              ? 'text-primary-600 dark:text-primary-400'
                              : 'text-gray-500 dark:text-gray-400'
                          }`} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">
                            {goal.label}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                            {goal.description}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {currentStep === 7 && (
            <div className="space-y-6">
              <div>
                <h2 className="section-title">
                  <CheckCircle className="inline mr-2 h-5 w-5" />
                  确认创建游戏
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  请确认你的DNA档案信息，点击创建按钮开始你的人生模拟之旅。
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
                <div className="space-y-4">
                  <div className="flex justify-between border-b border-gray-200 dark:border-gray-700 pb-2">
                    <span className="text-gray-600 dark:text-gray-400">玩家姓名</span>
                    <span className="font-medium text-gray-900 dark:text-white">{formData.playerName}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-200 dark:border-gray-700 pb-2">
                    <span className="text-gray-600 dark:text-gray-400">出生年份</span>
                    <span className="font-medium text-gray-900 dark:text-white">{formData.birthYear}年</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-200 dark:border-gray-700 pb-2">
                    <span className="text-gray-600 dark:text-gray-400">兴趣方向</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {formData.dna.interests.join('、')}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-gray-200 dark:border-gray-700 pb-2">
                    <span className="text-gray-600 dark:text-gray-400">认知风格</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {formData.dna.cognitiveStyle === 'A' ? '逻辑+稳健' :
                       formData.dna.cognitiveStyle === 'B' ? '逻辑+冒险' :
                       formData.dna.cognitiveStyle === 'C' ? '直觉+稳健' : '直觉+冒险'}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-gray-200 dark:border-gray-700 pb-2">
                    <span className="text-gray-600 dark:text-gray-400">高考成绩</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {formData.dna.gaokaoScore}/{formData.dna.gaokaoTotal}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">人生目标</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {formData.dna.lifeGoal === 'A' ? '权力' :
                       formData.dna.lifeGoal === 'B' ? '财富' :
                       formData.dna.lifeGoal === 'C' ? '自由' :
                       formData.dna.lifeGoal === 'D' ? '创造' : '安稳'}
                    </span>
                  </div>
                </div>
              </div>

              {submitError && (
                <div className="rounded-md bg-red-50 dark:bg-red-900/20 p-4">
                  <div className="flex">
                    <AlertCircle className="h-5 w-5 text-red-400 dark:text-red-300 mr-3 flex-shrink-0" />
                    <p className="text-sm text-red-700 dark:text-red-300">{submitError}</p>
                  </div>
                </div>
              )}

              {!user && (
                <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                  <div className="flex">
                    <AlertCircle className="h-5 w-5 text-yellow-500 dark:text-yellow-400 mr-3 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-yellow-800 dark:text-yellow-300">
                        你需要登录后才能创建游戏。点击创建按钮将跳转到登录页面。
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 导航按钮 */}
          <div className="flex justify-between pt-8 border-t border-gray-200 dark:border-gray-700">
            <button
              type="button"
              onClick={() => setCurrentStep(prev => Math.max(1, prev - 1))}
              className={`btn-secondary ${currentStep === 1 ? 'invisible' : ''}`}
              disabled={currentStep === 1}
            >
              上一步
            </button>

            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600 dark:text-gray-400">
                步骤 {currentStep} / {steps.length}
              </span>

              {currentStep < steps.length ? (
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="btn-primary"
                >
                  下一步
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleCreateGame}
                  disabled={isCreating}
                  className="btn-primary inline-flex items-center"
                >
                  {isCreating ? (
                    <>
                      <div className="loading-spinner w-4 h-4 border-2 mr-2"></div>
                      创建中...
                    </>
                  ) : (
                    <>
                      <Save className="mr-2 h-4 w-4" />
                      创建游戏
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* 提示信息 */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            所有数据仅用于游戏模拟，我们承诺保护你的隐私安全。
          </p>
        </div>
      </div>
    </div>
  );
}
