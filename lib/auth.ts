import { supabase } from '@/supabase-client';

export async function getCurrentUser() {
  try {
    const { data: { user }, error } = await supabase.auth.getUser();
    
    if (error) {
      console.error('获取用户失败:', error);
      return null;
    }
    
    return user;
  } catch (error) {
    console.error('获取用户异常:', error);
    return null;
  }
}

export async function signIn(email: string, password: string) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      console.error('登录失败:', error);
      return { success: false, error: error.message };
    }

    return { success: true, user: data.user };
  } catch (error) {
    console.error('登录异常:', error);
    return { success: false, error: '登录过程出现异常' };
  }
}

export async function signUp(email: string, password: string, name: string) {
  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
          created_at: new Date().toISOString()
        }
      }
    });

    if (error) {
      console.error('注册失败:', error);
      return { success: false, error: error.message };
    }

    return { success: true, user: data.user };
  } catch (error) {
    console.error('注册异常:', error);
    return { success: false, error: '注册过程出现异常' };
  }
}

export async function signOut() {
  try {
    const { error } = await supabase.auth.signOut();
    
    if (error) {
      console.error('登出失败:', error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (error) {
    console.error('登出异常:', error);
    return { success: false, error: '登出过程出现异常' };
  }
}

export async function resetPassword(email: string) {
  try {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/reset-password`
    });

    if (error) {
      console.error('重置密码失败:', error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (error) {
    console.error('重置密码异常:', error);
    return { success: false, error: '重置密码过程出现异常' };
  }
}

export async function updateUserProfile(updates: {
  name?: string;
  avatar_url?: string;
  bio?: string;
}) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return { success: false, error: '用户未登录' };
    }

    const { error } = await supabase.auth.updateUser({
      data: updates
    });

    if (error) {
      console.error('更新用户信息失败:', error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (error) {
    console.error('更新用户信息异常:', error);
    return { success: false, error: '更新用户信息过程出现异常' };
  }
}

export async function getSession() {
  try {
    const { data: { session }, error } = await supabase.auth.getSession();
    
    if (error) {
      console.error('获取会话失败:', error);
      return null;
    }
    
    return session;
  } catch (error) {
    console.error('获取会话异常:', error);
    return null;
  }
}

export function useAuth() {
  return {
    getCurrentUser,
    signIn,
    signUp,
    signOut,
    resetPassword,
    updateUserProfile,
    getSession
  };
}