'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { getToken, setToken, removeToken, isAuthenticated } from '@/lib/auth';
import { AuthCredentials } from '@/types';

export function useAuth() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticatedState, setIsAuthenticatedState] = useState(false);

  useEffect(() => {
    setIsAuthenticatedState(isAuthenticated());
    setIsLoading(false);
  }, []);

  const signIn = useCallback(async (credentials: AuthCredentials) => {
    try {
      const response = await api.signIn(credentials);
      setToken(response.accessToken);
      setIsAuthenticatedState(true);
      router.push('/tasks');
      return { success: true };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.message || 'Error signing in',
      };
    }
  }, [router]);

  const signUp = useCallback(async (credentials: AuthCredentials) => {
    try {
      await api.signUp(credentials);
      // After registration, automatically sign in
      const loginResponse = await api.signIn(credentials);
      setToken(loginResponse.accessToken);
      setIsAuthenticatedState(true);
      router.push('/tasks');
      return { success: true };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.message || 'Error creating account',
      };
    }
  }, [router]);

  const signOut = useCallback(() => {
    removeToken();
    setIsAuthenticatedState(false);
    router.push('/signin');
  }, [router]);

  return {
    isLoading,
    isAuthenticated: isAuthenticatedState,
    signIn,
    signUp,
    signOut,
  };
}
