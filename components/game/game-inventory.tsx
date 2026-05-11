import { Game } from '@/types';

interface GameInventoryProps {
  game: Game;
}

interface InventoryItem {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  category: 'skill' | 'certificate' | 'asset' | 'relationship' | 'experience';
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  effect?: string;
  acquired_at?: string;
}

export default function GameInventory({ game }: GameInventoryProps) {
  // 示例物品（实际应从游戏状态中获取）
  const inventoryItems: InventoryItem[] = [
    {
      id: 'item-1',
      name: '大学本科学历',
      description: '学士学位证书，开启白领职业道路的基础',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path d="M12 14l9-5-9-5-9 5 9 5z" />
          <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
        </svg>
      ),
      category: 'certificate',
      rarity: 'uncommon',
      effect: '+15学识，+5社交',
      acquired_at: '1995-09-01'
    },
    {
      id: 'item-2',
      name: '编程技能',
      description: '掌握Python和JavaScript编程，能够开发Web应用',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
      category: 'skill',
      rarity: 'rare',
      effect: '+25学识，+10财富',
      acquired_at: '1998-03-15'
    },
    {
      id: 'item-3',
      name: '第一桶金',
      description: '通过兼职工作积累的5万元启动资金',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      category: 'asset',
      rarity: 'common',
      effect: '+20财富',
      acquired_at: '1997-12-01'
    },
    {
      id: 'item-4',
      name: '导师关系',
      description: '建立了与大学教授的良好关系，获得职业指导',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      category: 'relationship',
      rarity: 'uncommon',
      effect: '+15社交，+5学识',
      acquired_at: '1996-10-20'
    },
    {
      id: 'item-5',
      name: '实习经历',
      description: '在知名企业完成3个月实习，获得宝贵工作经验',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      category: 'experience',
      rarity: 'common',
      effect: '+10学识，+5社交',
      acquired_at: '1997-07-01'
    }
  ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300';
      case 'uncommon': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'rare': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'epic': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300';
      case 'legendary': return 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300';
      default: return 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'skill': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300';
      case 'certificate': return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300';
      case 'asset': return 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300';
      case 'relationship': return 'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-300';
      case 'experience': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300';
      default: return 'bg-slate-100 text-slate-800 dark:bg-slate-900/30 dark:text-slate-300';
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
          人物物品栏
        </h2>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-slate-500 dark:text-slate-400">
            {inventoryItems.length}个物品
          </span>
          <span className="px-2 py-1 bg-gradient-to-r from-emerald-500 to-green-500 text-white text-xs font-medium rounded-full">
            已解锁
          </span>
        </div>
      </div>

      {/* 物品列表 */}
      <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
        {inventoryItems.map((item) => (
          <div
            key={item.id}
            className="group p-3 border border-slate-200 dark:border-slate-700 rounded-lg hover:border-slate-300 dark:hover:border-slate-600 hover:shadow-sm transition-all"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3">
                {/* 物品图标 */}
                <div className="relative">
                  <div className={`p-2 rounded-lg ${
                    item.rarity === 'common' ? 'bg-slate-100 dark:bg-slate-800' :
                    item.rarity === 'uncommon' ? 'bg-green-100 dark:bg-green-900/30' :
                    item.rarity === 'rare' ? 'bg-blue-100 dark:bg-blue-900/30' :
                    item.rarity === 'epic' ? 'bg-purple-100 dark:bg-purple-900/30' :
                    'bg-amber-100 dark:bg-amber-900/30'
                  }`}>
                    <div className={`${
                      item.rarity === 'common' ? 'text-slate-600 dark:text-slate-400' :
                      item.rarity === 'uncommon' ? 'text-green-600 dark:text-green-400' :
                      item.rarity === 'rare' ? 'text-blue-600 dark:text-blue-400' :
                      item.rarity === 'epic' ? 'text-purple-600 dark:text-purple-400' :
                      'text-amber-600 dark:text-amber-400'
                    }`}>
                      {item.icon}
                    </div>
                  </div>
                  
                  {/* 稀有度标记 */}
                  <div className={`absolute -top-1 -right-1 px-1 py-0.5 text-xs rounded-full ${getRarityColor(item.rarity)}`}>
                    {item.rarity === 'common' && '普通'}
                    {item.rarity === 'uncommon' && '优秀'}
                    {item.rarity === 'rare' && '稀有'}
                    {item.rarity === 'epic' && '史诗'}
                    {item.rarity === 'legendary' && '传说'}
                  </div>
                </div>

                {/* 物品信息 */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="font-medium text-slate-800 dark:text-slate-200 truncate">
                      {item.name}
                    </h3>
                    <span className={`px-1.5 py-0.5 text-xs rounded ${getCategoryColor(item.category)}`}>
                      {item.category === 'skill' && '技能'}
                      {item.category === 'certificate' && '证书'}
                      {item.category === 'asset' && '资产'}
                      {item.category === 'relationship' && '关系'}
                      {item.category === 'experience' && '经历'}
                    </span>
                  </div>
                  
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                    {item.description}
                  </p>
                  
                  {item.effect && (
                    <div className="inline-flex items-center space-x-1 px-2 py-1 bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 rounded">
                      <svg className="w-3 h-3 text-emerald-600 dark:text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                      <span className="text-xs font-medium text-emerald-700 dark:text-emerald-300">
                        {item.effect}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* 获得时间 */}
              {item.acquired_at && (
                <div className="text-xs text-slate-500 dark:text-slate-400 text-right">
                  <div>获得于</div>
                  <div className="font-medium">{item.acquired_at}</div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* 空状态 */}
      {inventoryItems.length === 0 && (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-gradient-to-r from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300 mb-2">
            物品栏为空
          </h3>
          <p className="text-slate-500 dark:text-slate-400 mb-4">
            通过完成成就和事件来获得物品
          </p>
          <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-medium rounded-lg hover:opacity-90 transition-opacity">
            查看可获得物品
          </button>
        </div>
      )}

      {/* 物品统计 */}
      <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
        <div className="grid grid-cols-2 gap-3">
          <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded">
            <div className="text-xs text-slate-500 dark:text-slate-400">总价值评分</div>
            <div className="font-bold text-slate-800 dark:text-slate-200 text-lg">
              {inventoryItems.reduce((sum, item) => {
                const value = item.rarity === 'common' ? 1 :
                             item.rarity === 'uncommon' ? 2 :
                             item.rarity === 'rare' ? 3 :
                             item.rarity === 'epic' ? 5 : 8;
                return sum + value;
              }, 0)}
            </div>
          </div>
          <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded">
            <div className="text-xs text-slate-500 dark:text-slate-400">最高稀有度</div>
            <div className="font-bold text-slate-800 dark:text-slate-200 text-lg">
              {(() => {
                const highestRarity = inventoryItems.reduce((highest, item) => {
                  const rarityValue = {
                    'common': 1,
                    'uncommon': 2,
                    'rare': 3,
                    'epic': 4,
                    'legendary': 5
                  }[item.rarity] || 0;
                  
                  const currentHighest = {
                    'common': 1,
                    'uncommon': 2,
                    'rare': 3,
                    'epic': 4,
                    'legendary': 5
                  }[highest.rarity] || 0;
                  
                  return rarityValue > currentHighest ? item : highest;
                }, inventoryItems[0] || { rarity: 'common' });
                
                return highestRarity.rarity === 'common' ? '普通' :
                       highestRarity.rarity === 'uncommon' ? '优秀' :
                       highestRarity.rarity === 'rare' ? '稀有' :
                       highestRarity.rarity === 'epic' ? '史诗' : '传说';
              })()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}