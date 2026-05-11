'use client';

import { useState, useRef, useEffect } from 'react';
import { Game } from '@/types';

interface GameChatProps {
  game: Game;
  isInitialized: boolean;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  syncBlocks?: Record<string, any>;
}

export default function GameChat({ game, isInitialized }: GameChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    if (game.game_state?.chat_history) {
      return game.game_state.chat_history.map((msg, index) => ({
        id: `msg-${index}`,
        role: msg.role as 'user' | 'assistant' | 'system',
        content: msg.content,
        timestamp: new Date(),
        syncBlocks: msg.sync_blocks
      }));
    }
    return [];
  });
  
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isInitializing, setIsInitializing] = useState(!isInitialized);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  
  // 自动滚动到底部
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);
  
  // 如果游戏未初始化，发送第一条AI消息
  useEffect(() => {
    if (!isInitialized && !isInitializing) {
      initializeGame();
    }
  }, [isInitialized]);
  
  const initializeGame = async () => {
    setIsInitializing(true);
    try {
      // 调用API初始化游戏
      const response = await fetch(`/api/game/${game.id}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: '开始游戏',
          isInitialization: true 
        })
      });
      
      if (response.ok) {
        const data = await response.json();
        setMessages(prev => [...prev, {
          id: `ai-init`,
          role: 'assistant',
          content: data.message,
          timestamp: new Date(),
          syncBlocks: data.syncBlocks
        }]);
      }
    } catch (error) {
      console.error('初始化失败:', error);
    } finally {
      setIsInitializing(false);
    }
  };
  
  const handleSendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');

    const newUserMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: userMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newUserMessage]);
    setIsLoading(true);

    try {
      const res = await fetch(`/api/game/${game.id}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage }),
      });

      if (!res.ok) throw new Error(`API error: ${res.status}`);
      const data = await res.json();

      setMessages(prev => [...prev, {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: data.message,
        timestamp: new Date(),
        syncBlocks: data.syncData,
      }]);
    } catch (error) {
      console.error('发送消息失败:', error);
      setMessages(prev => [...prev, {
        id: `error-${Date.now()}`,
        role: 'system',
        content: '抱歉，AI暂时无法回复。请稍后重试。',
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const formatMessage = (content: string) => {
    return content;
  };
  
  const renderMessage = (message: ChatMessage) => {
    const isUser = message.role === 'user';
    const isSystem = message.role === 'system';
    
    return (
      <div
        key={message.id}
        className={`flex ${isUser ? 'justify-end' : 'justify-start'} ${isSystem ? 'justify-center' : ''} mb-6`}
      >
        <div className={`flex max-w-3xl ${isUser ? 'flex-row-reverse' : 'flex-row'} items-start space-x-3`}>
          {/* 头像 */}
          {!isSystem && (
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isUser ? 'bg-gradient-to-r from-blue-500 to-indigo-500' : 'bg-gradient-to-r from-emerald-500 to-green-500'}`}>
              <span className="text-white font-bold text-sm">
                {isUser ? '你' : 'AI'}
              </span>
            </div>
          )}
          
          {/* 消息内容 */}
          <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
            {!isSystem && (
              <span className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                {message.timestamp.toLocaleTimeString('zh-CN', { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </span>
            )}
            
            <div className={`rounded-2xl px-5 py-3 ${isSystem 
              ? 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300' 
              : isUser 
                ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white' 
                : 'bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-800 dark:text-slate-200'
            }`}>
              <div className="prose prose-sm dark:prose-invert max-w-none">
                {formatMessage(message.content)}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  return (
    <div className="h-full flex flex-col">
      {/* 聊天历史区域 */}
      <div 
        ref={chatContainerRef}
        className="flex-1 overflow-y-auto max-h-[500px] p-4"
      >
        {messages.length === 0 && !isInitializing ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-100 to-indigo-100 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300 mb-2">
              开始你的人生模拟
            </h3>
            <p className="text-slate-500 dark:text-slate-400 mb-6">
              请发送第一条消息来启动游戏，AI将引导你进入人生旅程
            </p>
            <div className="inline-flex space-x-2">
              <button
                onClick={() => setInput('我想开始新的人生旅程')}
                className="px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg text-sm hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
              >
                我想开始新的人生旅程
              </button>
              <button
                onClick={() => setInput('请根据我的DNA档案推荐人生路径')}
                className="px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg text-sm hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
              >
                根据DNA推荐路径
              </button>
            </div>
          </div>
        ) : isInitializing ? (
          <div className="text-center py-12">
            <div className="animate-pulse flex flex-col items-center space-y-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"></div>
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32"></div>
              <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-48"></div>
              <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded w-24"></div>
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            {messages.map(renderMessage)}
          </div>
        )}
        
        {/* 加载指示器 */}
        {isLoading && (
          <div className="flex justify-start mb-6">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-emerald-500 to-green-500 flex items-center justify-center">
                <span className="text-white font-bold text-sm">AI</span>
              </div>
              <div className="bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-2xl px-5 py-3">
                <div className="flex space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* 输入区域 */}
      <div className="border-t border-slate-200 dark:border-slate-700 p-4">
        <div className="flex space-x-3">
          <div className="flex-1">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              placeholder="输入你的决策或与AI对话..."
              className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
              rows={2}
              disabled={isLoading || isInitializing}
            />
          </div>
          <button
            onClick={handleSendMessage}
            disabled={isLoading || isInitializing || !input.trim()}
            className="self-end px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-medium rounded-xl hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity flex items-center space-x-2"
          >
            <span>{isLoading ? '发送中...' : '发送'}</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
        <div className="mt-2 flex justify-between items-center text-xs text-slate-500 dark:text-slate-400">
          <span>按 Enter 发送，Shift + Enter 换行</span>
          <span>AI将根据你的决策生成新的情境和状态变化</span>
        </div>
      </div>
    </div>
  );
}