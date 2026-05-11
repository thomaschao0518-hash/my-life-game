'use client';

import { 
  Wrench, 
  Search, 
  Palette, 
  Users, 
  Briefcase, 
  ClipboardCheck,
  Zap,
  Shield,
  Target,
  Lightbulb
} from 'lucide-react';

interface DNAFormProps {
  formData: any;
  onFormChange: (field: string, value: any) => void;
  currentStep: number;
}

export function DNAForm({ formData, onFormChange, currentStep }: DNAFormProps) {
  const riasecOptions = [
    {
      value: 'R',
      label: '实践动手型 (Realistic)',
      description: '喜欢操作工具、机器，动手能力强，偏好具体任务',
      icon: Wrench,
      color: 'bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400',
    },
    {
      value: 'I',
      label: '研究探索型 (Investigative)',
      description: '喜欢思考、分析、研究，好奇心强，偏好智力挑战',
      icon: Search,
      color: 'bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400',
    },
    {
      value: 'A',
      label: '艺术创造型 (Artistic)',
      description: '喜欢创造、表达、设计，想象力丰富，偏好自由灵活',
      icon: Palette,
      color: 'bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400',
    },
    {
      value: 'S',
      label: '社交服务型 (Social)',
      description: '喜欢帮助他人、沟通交流，有同情心，偏好团队合作',
      icon: Users,
      color: 'bg-pink-100 dark:bg-pink-900/20 text-pink-600 dark:text-pink-400',
    },
    {
      value: 'E',
      label: '商业领导型 (Enterprising)',
      description: '喜欢领导、说服、经营，有野心，偏好竞争环境',
      icon: Briefcase,
      color: 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400',
    },
    {
      value: 'C',
      label: '规则执行型 (Conventional)',
      description: '喜欢有序、规范、细节，有条理，偏好结构化环境',
      icon: ClipboardCheck,
      color: 'bg-gray-100 dark:bg-gray-900/20 text-gray-600 dark:text-gray-400',
    },
  ];

  const cognitiveStyles = [
    {
      value: 'A',
      label: '逻辑 + 稳健',
      description: '理性分析，谨慎决策，偏好稳定可靠的选择',
      icon: Shield,
    },
    {
      value: 'B',
      label: '逻辑 + 冒险',
      description: '理性分析，敢于冒险，偏好高回报的机会',
      icon: Zap,
    },
    {
      value: 'C',
      label: '直觉 + 稳健',
      description: '凭感觉决策，但相对谨慎，偏好平衡的选择',
      icon: Target,
    },
    {
      value: 'D',
      label: '直觉 + 冒险',
      description: '凭感觉决策，大胆尝试，偏好创新和变化',
      icon: Lightbulb,
    },
  ];

  const handleInterestToggle = (value: 'R'|'I'|'A'|'S'|'E'|'C') => {
    const currentInterests = [...formData.dna.interests];
    
    if (currentInterests.includes(value)) {
      // 移除已选
      const newInterests = currentInterests.filter(v => v !== value);
      onFormChange('dna.interests', newInterests);
    } else if (currentInterests.length < 2) {
      // 添加新选（最多2个）
      const newInterests = [...currentInterests, value];
      onFormChange('dna.interests', newInterests);
    }
    // 如果已选2个，不能再添加
  };

  const handleCognitiveStyleSelect = (value: 'A'|'B'|'C'|'D') => {
    onFormChange('dna.cognitiveStyle', value);
  };

  return (
    <div className="space-y-8">
      {/* RIASEC兴趣选择部分 */}
      <div className="form-section">
        <div>
          <h2 className="section-title">
            <Wrench className="inline mr-2 h-5 w-5" />
            RIASEC兴趣方向
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            选择最能描述你的两个兴趣方向。基于霍兰德职业兴趣理论，这将影响你的职业偏好和发展路径。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {riasecOptions.map((option) => {
            const Icon = option.icon;
            const isSelected = formData.dna.interests.includes(option.value);
            
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => handleInterestToggle(option.value as any)}
                disabled={!isSelected && formData.dna.interests.length >= 2}
                className={`p-4 rounded-lg border-2 text-left transition-all ${
                  isSelected
                    ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                } ${!isSelected && formData.dna.interests.length >= 2 ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <div className="flex items-start mb-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-3 ${option.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {option.label}
                    </h3>
                    <div className={`mt-1 text-xs font-medium px-2 py-1 rounded-full inline-block ${
                      isSelected ? 'bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400' : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400'
                    }`}>
                      {option.value}型
                    </div>
                  </div>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {option.description}
                </p>
                <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {isSelected ? '已选择' : '点击选择'}
                    </span>
                    {isSelected && (
                      <div className="w-5 h-5 rounded-full bg-primary-600 flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-4">
          <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-center mr-4">
              <div className="w-3 h-3 rounded-full bg-primary-600 mr-2"></div>
              <span>已选择：{formData.dna.interests.length}/2</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-gray-300 dark:bg-gray-600 mr-2"></div>
              <span>可选择：{2 - formData.dna.interests.length}</span>
            </div>
          </div>
          {formData.dna.interests.length === 0 && (
            <p className="mt-2 text-sm text-yellow-600 dark:text-yellow-400">
              请至少选择一个兴趣方向
            </p>
          )}
        </div>
      </div>

      {/* 认知风格选择部分 */}
      <div className="form-section">
        <div>
          <h2 className="section-title">
            <Brain className="inline mr-2 h-5 w-5" />
            认知风格
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            选择最符合你决策风格的组合。这将影响你在游戏中的风险偏好和决策方式。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cognitiveStyles.map((style) => {
            const Icon = style.icon;
            const isSelected = formData.dna.cognitiveStyle === style.value;
            
            return (
              <button
                key={style.value}
                type="button"
                onClick={() => handleCognitiveStyleSelect(style.value as any)}
                className={`p-4 rounded-lg border-2 text-left transition-all ${
                  isSelected
                    ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                }`}
              >
                <div className="flex items-center mb-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-3 ${
                    isSelected ? 'bg-primary-100 dark:bg-primary-900' : 'bg-gray-100 dark:bg-gray-800'
                  }`}>
                    <Icon className={`h-5 w-5 ${
                      isSelected ? 'text-primary-600 dark:text-primary-400' : 'text-gray-500 dark:text-gray-400'
                    }`} />
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {style.label}
                  </h3>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {style.description}
                </p>
                <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {isSelected ? '当前选择' : '点击选择'}
                    </span>
                    {isSelected && (
                      <div className="w-5 h-5 rounded-full bg-primary-600 flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
              <div className="font-medium text-gray-900 dark:text-white mb-1">决策维度</div>
              <div className="text-gray-600 dark:text-gray-400">
                逻辑 vs 直觉：你更依赖数据分析还是直觉感受？
              </div>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
              <div className="font-medium text-gray-900 dark:text-white mb-1">风险偏好</div>
              <div className="text-gray-600 dark:text-gray-400">
                稳健 vs 冒险：你更倾向于稳定安全还是高回报机会？
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 天赋提示 */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
        <div className="flex">
          <Lightbulb className="h-6 w-6 text-blue-500 dark:text-blue-400 mr-4 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-semibold text-blue-800 dark:text-blue-300 mb-2">
              隐藏天赋系统
            </h3>
            <p className="text-sm text-blue-700 dark:text-blue-400 mb-3">
              基于你的DNA档案，系统将为你生成2-3个隐藏天赋。
              部分天赋在游戏开始时就会揭示，其余天赋会在特定场景中触发。
            </p>
            <div className="text-xs text-blue-600 dark:text-blue-500 space-y-1">
              <p>• 天赋会影响特定决策的成功概率</p>
              <p>• 天赋揭示带来属性加成和特殊剧情</p>
              <p>• 不同DNA组合可能触发不同天赋</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}