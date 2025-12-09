'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState, ReactNode } from 'react';
import { WooCommerceAPI, requestHandlers, Product } from '@/services/api';

export type CartLineItem = {
  key: string;
  productId: number;
  name: string;
  quantity: number;
  price: number;
  image?: string;
  variationId?: number;
};

type CartContextValue = {
  items: CartLineItem[];
  subtotal: number;
  loading: boolean;
  cartId?: string;
  refreshCart: () => Promise<void>;
  addToCart: (product: Product, quantity?: number, variationId?: number) => Promise<void>;
  updateQuantity: (key: string, quantity: number) => Promise<void>;
  removeItem: (key: string) => Promise<void>;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

const formatCartItems = (items: any[]): CartLineItem[] =>
  items?.map((item) => ({
    key: item.key,
    productId: item.id,
    name: item.name,
    quantity: item.quantity,
    price: Number(item.prices?.price || 0) / 100,
    image: item.images?.[0]?.src,
    variationId: item.variation_id
  })) || [];

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartLineItem[]>([]);
  const [subtotal, setSubtotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [cartId, setCartId] = useState<string | undefined>();

  const refreshCart = useCallback(async () => {
    try {
      setLoading(true);
      const data = await WooCommerceAPI.getCart();
      setItems(formatCartItems(data.items));
      setSubtotal(Number(data.totals?.total_price || 0) / 100);
      setCartId(data.id);
    } catch (error) {
      requestHandlers.handleError(error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const addToCart = useCallback(
    async (product: Product, quantity = 1, variationId?: number) => {
      try {
        setLoading(true);
        await WooCommerceAPI.addToCart({
          id: product.id,
          quantity,
          variation_id: variationId
        });
        await refreshCart();
      } catch (error) {
        requestHandlers.handleError(error);
      } finally {
        setLoading(false);
      }
    },
    [refreshCart]
  );

  const updateQuantity = useCallback(
    async (key: string, quantity: number) => {
      try {
        setLoading(true);
        await WooCommerceAPI.updateCartItem(key, quantity);
        await refreshCart();
      } catch (error) {
        requestHandlers.handleError(error);
      } finally {
        setLoading(false);
      }
    },
    [refreshCart]
  );

  const removeItem = useCallback(
    async (key: string) => {
      try {
        setLoading(true);
        await WooCommerceAPI.removeCartItem(key);
        await refreshCart();
      } catch (error) {
        requestHandlers.handleError(error);
      } finally {
        setLoading(false);
      }
    },
    [refreshCart]
  );

  const value = useMemo(
    () => ({ items, subtotal, loading, cartId, refreshCart, addToCart, updateQuantity, removeItem }),
    [items, subtotal, loading, cartId, addToCart, updateQuantity, removeItem, refreshCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};
