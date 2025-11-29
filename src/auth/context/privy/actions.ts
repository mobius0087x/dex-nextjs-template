import axios from 'axios';

import axiosInstance, { endpoints } from 'src/utils/axios';

export const STORAGE_KEY = 'jwt_access_token';

export interface AuthenticateParams {
  identityToken: string;
  accessToken: string;
}

export interface AuthenticateResponse {
  accessToken: string;
  expiresIn: number;
  user: AuthenticatedUser;
}

export interface AuthenticatedUser {
  id: string;
  username?: string | null;
  email?: string | null;
  phone?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  avatar?: string | null;
  languageCode?: string | null;
  extra?: any | null;
  lastLoginAt?: Date | null;
  createdAt: Date;
  updatedAt?: Date | null;
}

export const authenticate = async (params: AuthenticateParams): Promise<AuthenticateResponse> => {
  try {
    const res = await axiosInstance.post<AuthenticateResponse>(
      endpoints.auth.privy.authenticate,
      params
    );
    const { accessToken, expiresIn } = res.data;
    if (!accessToken) {
      throw new Error('Access token not found in response');
    }
    setSession(accessToken, expiresIn);
    return res.data;
  } catch (error) {
    console.error('Error during sign in:', error);
    throw error;
  }
};

export function tokenExpired(exp: number) {
  const currentTime = Date.now();
  const timeLeft = exp * 1000 - currentTime;

  setTimeout(() => {
    try {
      alert('Token expired!');
      sessionStorage.removeItem(STORAGE_KEY);
      // NOTE: JWT auth is disabled, redirect to home page
      window.location.href = '/';
    } catch (error) {
      console.error('Error during token expiration:', error);
      throw error;
    }
  }, timeLeft);
}

export async function setSession(accessToken: string | null, exp: number) {
  try {
    if (accessToken) {
      sessionStorage.setItem(STORAGE_KEY, accessToken);
      axiosInstance.defaults.headers.common.Authorization = `Bearer ${accessToken}`;
      axios.defaults.headers.common.Authorization = `Bearer ${accessToken}`;
      const decodedToken = jwtDecode(accessToken); // ~3 days by minimals server

      if (decodedToken && 'exp' in decodedToken) {
        tokenExpired(decodedToken.exp);
      } else {
        throw new Error('Invalid access token!');
      }
    } else {
      sessionStorage.removeItem(STORAGE_KEY);
      delete axiosInstance.defaults.headers.common.Authorization;
      delete axios.defaults.headers.common.Authorization;
    }
  } catch (error) {
    console.error('Error during set session:', error);
    throw error;
  }
}

export function jwtDecode(token: string) {
  try {
    if (!token) return null;

    const parts = token.split('.');
    if (parts.length < 2) {
      throw new Error('Invalid token!');
    }

    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const decoded = JSON.parse(atob(base64));

    return decoded;
  } catch (error) {
    console.error('Error decoding token:', error);
    throw error;
  }
}
