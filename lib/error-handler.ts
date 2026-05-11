import { NextResponse } from 'next/server';

/**
 * 错误代码枚举
 */
export enum ErrorCode {
  UNAUTHORIZED = 'UNAUTHORIZED',
  FORBIDDEN = 'FORBIDDEN',
  NOT_FOUND = 'NOT_FOUND',
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  INTERNAL_ERROR = 'INTERNAL_ERROR',
  SERVICE_UNAVAILABLE = 'SERVICE_UNAVAILABLE',
  RATE_LIMITED = 'RATE_LIMITED',
}

/**
 * 应用错误类
 */
export class AppError extends Error {
  code: ErrorCode;
  statusCode: number;
  details?: string;

  constructor(message: string, code: ErrorCode, statusCode: number, details?: string) {
    super(message);
    this.name = 'AppError';
    this.code = code;
    this.statusCode = statusCode;
    this.details = details;
  }

  static unauthorized(message = '需要登录'): AppError {
    return new AppError(message, ErrorCode.UNAUTHORIZED, 401);
  }

  static forbidden(message = '无权访问'): AppError {
    return new AppError(message, ErrorCode.FORBIDDEN, 403);
  }

  static notFound(message = '资源不存在'): AppError {
    return new AppError(message, ErrorCode.NOT_FOUND, 404);
  }

  static validation(message: string, details?: string): AppError {
    return new AppError(message, ErrorCode.VALIDATION_ERROR, 400, details);
  }

  static internal(message = '服务器内部错误'): AppError {
    return new AppError(message, ErrorCode.INTERNAL_ERROR, 500);
  }

  static serviceUnavailable(message = '服务暂时不可用'): AppError {
    return new AppError(message, ErrorCode.SERVICE_UNAVAILABLE, 503);
  }

  static rateLimited(message = '请求过于频繁'): AppError {
    return new AppError(message, ErrorCode.RATE_LIMITED, 429);
  }
}

/**
 * API错误响应接口
 */
interface ErrorResponse {
  error: string;
  code: ErrorCode;
  details?: string;
}

/**
 * 处理API错误并返回统一格式的响应
 */
export function handleApiError(error: unknown, context?: string): NextResponse<ErrorResponse> {
  const isDev = process.env.NODE_ENV === 'development';

  // 记录完整错误信息（用于调试和日志）
  const errorInfo = {
    context,
    timestamp: new Date().toISOString(),
    error: error instanceof Error ? {
      name: error.name,
      message: error.message,
      stack: error.stack,
    } : error,
  };

  if (isDev) {
    console.error('[API Error]', JSON.stringify(errorInfo, null, 2));
  } else {
    console.error(`[${context || 'API'}] Error:`, error instanceof Error ? error.message : 'Unknown error');
  }

  // 处理已知的AppError
  if (error instanceof AppError) {
    const response: ErrorResponse = {
      error: error.message,
      code: error.code,
    };

    // 仅在开发环境返回详细错误信息
    if (isDev && error.details) {
      response.details = error.details;
    }

    return NextResponse.json(response, { status: error.statusCode });
  }

  // 处理Supabase错误
  if (error && typeof error === 'object' && 'code' in error) {
    const supabaseError = error as { code: string; message: string };
    if (supabaseError.code === 'PGRST116') {
      return NextResponse.json(
        { error: '资源不存在', code: ErrorCode.NOT_FOUND },
        { status: 404 }
      );
    }
  }

  // 默认内部错误响应
  const response: ErrorResponse = {
    error: '服务器内部错误，请稍后重试',
    code: ErrorCode.INTERNAL_ERROR,
  };

  // 仅在开发环境返回错误详情
  if (isDev && error instanceof Error) {
    response.details = error.message;
  }

  return NextResponse.json(response, { status: 500 });
}

/**
 * 验证必需字段
 */
export function validateRequired(value: unknown, fieldName: string): void {
  if (value === undefined || value === null || value === '') {
    throw AppError.validation(`${fieldName}不能为空`);
  }
}

/**
 * 验证数字范围
 */
export function validateRange(value: number, min: number, max: number, fieldName: string): void {
  if (typeof value !== 'number' || isNaN(value)) {
    throw AppError.validation(`${fieldName}必须是有效数字`);
  }
  if (value < min || value > max) {
    throw AppError.validation(`${fieldName}必须在 ${min} 到 ${max} 之间`);
  }
}

/**
 * 验证枚举值
 */
export function validateEnum<T extends string>(value: string, enumValues: readonly T[], fieldName: string): T {
  if (!enumValues.includes(value as T)) {
    throw AppError.validation(`${fieldName}必须是以下值之一: ${enumValues.join(', ')}`);
  }
  return value as T;
}
