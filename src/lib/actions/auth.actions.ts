'use server';

import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { LoginRequest } from '../types/user.type';

// Güvenlik için token süreleri
const ACCESS_TOKEN_EXPIRY = 60 * 15; // 15 dakika (saniye cinsinden)
const REFRESH_TOKEN_EXPIRY = 60 * 60 * 24 * 7; // 7 gün (saniye cinsinden)

export async function loginAction(formData: LoginRequest) {
  try {
    // API'ya istek gönder
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/auth/login/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      const error = await response.json();
      return { success: false, error: error.message || 'Giriş başarısız oldu' };
    }

    const data = await response.json();
    const { tokens, user } = data;

    // HTTP-only cookie olarak access token ayarla
    const cookieStore = await cookies();
    cookieStore.set('access_token', tokens.access, { 
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: ACCESS_TOKEN_EXPIRY,
      path: '/',
      sameSite: 'lax',
    });

    // HTTP-only cookie olarak refresh token ayarla
    cookieStore.set('refresh_token', tokens.refresh, { 
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: REFRESH_TOKEN_EXPIRY,
      path: '/',
      sameSite: 'lax',
    });

    // User bilgilerini normale cookie olarak ayarla (hassas bilgiler olmadan)
    cookieStore.set('user_info', JSON.stringify({
      id: user.id,
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
      avatar: user.avatar,
      role: user.role,
    }), {
      secure: process.env.NODE_ENV === 'production',
      maxAge: ACCESS_TOKEN_EXPIRY,
      path: '/',
      sameSite: 'lax',
    });

    // Sayfaları yenile
    
    return { success: true, user };
  } catch (error: any) {
    console.error('Login error:', error);
    return { 
      success: false, 
      error: error.message || 'Bir hata oluştu. Lütfen tekrar deneyin.' 
    };
  }
}

export async function logoutAction() {
  try {
    // Cookie'leri temizle
    const cookieStore = await cookies();
    cookieStore.delete('access_token');
    cookieStore.delete('refresh_token');
    cookieStore.delete('user_info');

    // Sayfaları yenile
    
    return { success: true };
  } catch (error) {
    console.error('Logout error:', error);
    return { success: false, error: 'Çıkış yapılırken bir hata oluştu' };
  }
}

export async function getUserAction() {
  try {
    const cookieStore = await cookies();
    const userInfoCookie = cookieStore.get('user_info');
    
    if (!userInfoCookie?.value) {
      return { success: false, error: 'Kullanıcı oturumu bulunamadı' };
    }
    
    const userInfo = JSON.parse(userInfoCookie.value);
    
    // Eğer gerekirse access token ile API'dan kullanıcı bilgilerini al
    // const accessToken = cookieStore.get('access_token')?.value;
    // if (accessToken) {
    //   // API'ya istek gönder ve güncel kullanıcı bilgilerini al
    // }
    
    return { success: true, user: userInfo };
  } catch (error: any) {
    console.error('Get user error:', error);
    return { success: false, error: error.message || 'Kullanıcı bilgileri alınamadı' };
  }
}

export async function refreshTokenAction() {
  try {
    const cookieStore = await cookies();
    const refreshToken = cookieStore.get('refresh_token')?.value;
    
    if (!refreshToken) {
      return { success: false, error: 'Yenileme tokeni bulunamadı' };
    }
    
    // API'ya refresh token isteği gönder
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/refresh`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ refresh: refreshToken }),
    });
    
    if (!response.ok) {
      // Token yenileme başarısız oldu, oturumu temizle
      cookieStore.delete('access_token');
      cookieStore.delete('refresh_token');
      cookieStore.delete('user_info');
      
      return { success: false, error: 'Oturum süresi doldu, lütfen tekrar giriş yapın' };
    }
    
    const data = await response.json();
    
    // Yeni access token'ı ayarla
    cookieStore.set('access_token', data.access, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: ACCESS_TOKEN_EXPIRY,
      path: '/',
      sameSite: 'lax',
    });
    
    return { success: true };
  } catch (error: any) {
    console.error('Refresh token error:', error);
    return { success: false, error: error.message || 'Token yenilenirken bir hata oluştu' };
  }
} 