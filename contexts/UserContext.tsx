'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState, ReactNode } from 'react';
import { WooCommerceAPI, requestHandlers, setWooCommerceToken } from '@/services/api';

type User = {
  id: number;
  email: string;
  name: string;
  token?: string;
};

type UserContextValue = {
  user: User | null;
  loading: boolean;
  error: string | null;
  login: (username: string, password: string) => Promise<void>;
  register: (payload: { email: string; username: string; password: string }) => Promise<void>;
  logout: () => void;
  fetchOrders: () => Promise<any[]>;
};

const UserContext = createContext<UserContextValue | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('woo_user');
    if (storedUser) {
      const parsed: User = JSON.parse(storedUser);
      setUser(parsed);
      setWooCommerceToken(parsed.token);
    }
  }, []);

  useEffect(() => {
    if (user) {
      localStorage.setItem('woo_user', JSON.stringify(user));
      setWooCommerceToken(user.token);
    } else {
      localStorage.removeItem('woo_user');
      setWooCommerceToken(undefined);
    }
  }, [user]);

  const login = useCallback(async (username: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await WooCommerceAPI.login(username, password);
      setUser({ id: response.user_id, email: response.user_email, name: response.user_display_name, token: response.token });
      setWooCommerceToken(response.token);
    } catch (error) {
      const message = requestHandlers.handleError(error);
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(
    async ({ email, username, password }: { email: string; username: string; password: string }) => {
      setLoading(true);
      try {
        const response = await WooCommerceAPI.register({
          email,
          username,
          password
        });
        setUser({ id: response.id, email: response.email, name: response.username });
      } catch (error) {
        const message = requestHandlers.handleError(error);
        setError(message);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const logout = useCallback(() => setUser(null), []);

  const fetchOrders = useCallback(async () => {
    if (!user?.id) return [];
    try {
      setLoading(true);
      const data = await WooCommerceAPI.getOrders(user.id);
      return data;
    } catch (error) {
      const message = requestHandlers.handleError(error);
      setError(message);
      return [];
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  const value = useMemo(
    () => ({ user, loading, error, login, register, logout, fetchOrders }),
    [user, loading, error, login, register, logout, fetchOrders]
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within UserProvider');
  }
  return context;
};
