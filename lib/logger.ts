import { NextRequest } from 'next/server';

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

interface LogEntry {
  timestamp: string;
  level: LogLevel;
  message: string;
  context?: string;
  requestId?: string;
  userId?: string;
  metadata?: Record<string, unknown>;
  error?: {
    name: string;
    message: string;
    stack?: string;
  };
}

class Logger {
  private context: string;
  private requestId?: string;
  private userId?: string;

  constructor(context: string) {
    this.context = context;
  }

  setRequestId(id: string) {
    this.requestId = id;
  }

  setUserId(id: string) {
    this.userId = id;
  }

  private log(level: LogLevel, message: string, metadata?: Record<string, unknown>) {
    const entry: LogEntry = {
      timestamp: new Date().toISOString(),
      level,
      message,
      context: this.context,
      requestId: this.requestId,
      userId: this.userId,
      metadata,
    };

    // 生产环境：发送到日志服务（如Sentry、LogRocket等）
    if (process.env.NODE_ENV === 'production') {
      this.sendToLogService(entry);
    } else {
      // 开发环境：格式化输出
      const logMethod = level === 'error' ? console.error :
                       level === 'warn' ? console.warn : console.log;

      // 彩色输出
      const colors = {
        debug: '\x1b[36m', // 青色
        info: '\x1b[32m',  // 绿色
        warn: '\x1b[33m',  // 黄色
        error: '\x1b[31m', // 红色
      };
      const reset = '\x1b[0m';

      const prefix = `${colors[level]}[${entry.timestamp}] [${level.toUpperCase()}] [${this.context}]${reset}`;
      const formattedMessage = `${prefix} ${message}`;

      if (metadata) {
        logMethod(formattedMessage, metadata);
      } else {
        logMethod(formattedMessage);
      }
    }
  }

  private sendToLogService(entry: LogEntry) {
    // 集成Sentry或其他日志服务
    if (entry.level === 'error' && entry.error) {
      // 这里可以集成Sentry
      // Sentry.captureException(new Error(entry.message), { extra: entry });
    }

    // 发送到中央日志服务（示例）
    if (process.env.LOG_SERVICE_URL) {
      try {
        fetch(process.env.LOG_SERVICE_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(entry),
        }).catch(() => {
          // 静默失败，避免影响主流程
        });
      } catch (error) {
        // 忽略错误
      }
    }
  }

  debug(message: string, metadata?: Record<string, unknown>) {
    if (process.env.NODE_ENV !== 'production') {
      this.log('debug', message, metadata);
    }
  }

  info(message: string, metadata?: Record<string, unknown>) {
    this.log('info', message, metadata);
  }

  warn(message: string, metadata?: Record<string, unknown>) {
    this.log('warn', message, metadata);
  }

  error(message: string, error?: Error, metadata?: Record<string, unknown>) {
    const entry: LogEntry = {
      timestamp: new Date().toISOString(),
      level: 'error',
      message,
      context: this.context,
      requestId: this.requestId,
      userId: this.userId,
      metadata,
    };

    if (error) {
      entry.error = {
        name: error.name,
        message: error.message,
        stack: error.stack,
      };
    }

    this.log('error', message, { ...metadata, error: entry.error });
  }

  // 性能监控
  time(label: string) {
    if (process.env.NODE_ENV !== 'production') {
      console.time(`[${this.context}] ${label}`);
    }
  }

  timeEnd(label: string, metadata?: Record<string, unknown>) {
    if (process.env.NODE_ENV !== 'production') {
      console.timeEnd(`[${this.context}] ${label}`);
      if (metadata) {
        this.debug(`Timer ${label} completed`, metadata);
      }
    }
  }

  // HTTP请求日志
  logRequest(request: NextRequest, userId?: string) {
    const requestId = crypto.randomUUID();
    this.setRequestId(requestId);
    if (userId) {
      this.setUserId(userId);
    }

    this.info('Request started', {
      method: request.method,
      path: request.nextUrl.pathname,
      query: Object.fromEntries(request.nextUrl.searchParams.entries()),
      userAgent: request.headers.get('user-agent'),
      ip: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip'),
    });

    return requestId;
  }

  logResponse(requestId: string, status: number, duration: number) {
    this.setRequestId(requestId);
    this.info('Request completed', {
      status,
      duration,
      durationUnit: 'ms',
    });
  }
}

export function createLogger(context: string): Logger {
  return new Logger(context);
}

// 请求上下文中间件
export function withRequestLogging(
  handler: (request: NextRequest) => Promise<Response>,
  context: string
) {
  return async (request: NextRequest) => {
    const logger = createLogger(context);
    const requestId = crypto.randomUUID();
    logger.setRequestId(requestId);

    // 提取用户ID（如果存在）
    const authHeader = request.headers.get('authorization');
    // 这里可以根据实际情况提取用户ID
    // 例如从JWT token或session中提取

    logger.info('Request started', {
      method: request.method,
      path: request.nextUrl.pathname,
    });

    const startTime = Date.now();

    try {
      const response = await handler(request);

      logger.logResponse(requestId, response.status, Date.now() - startTime);

      return response;
    } catch (error) {
      logger.error('Request failed', error as Error, {
        duration: Date.now() - startTime,
      });
      throw error;
    }
  };
}

// 全局日志实例
export const appLogger = createLogger('App');