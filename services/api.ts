import axios, { AxiosInstance } from 'axios';

type WooCredentials = {
  baseUrl?: string;
  consumerKey?: string;
  consumerSecret?: string;
  jwtToken?: string;
};

const wooCredentials: WooCredentials = {
  baseUrl: process.env.NEXT_PUBLIC_WC_BASE_URL,
  consumerKey: process.env.NEXT_PUBLIC_WC_CONSUMER_KEY,
  consumerSecret: process.env.NEXT_PUBLIC_WC_CONSUMER_SECRET
};

const restBase = wooCredentials.baseUrl
  ? `${wooCredentials.baseUrl.replace(/\/$/, '')}/wp-json`
  : 'https://your-store-url.com/wp-json';

const toBase64 = (value: string) => {
  if (typeof window === 'undefined') {
    return Buffer.from(value).toString('base64');
  }
  return window.btoa(value);
};

const sanitizeParams = (params: Record<string, unknown>) =>
  Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== undefined && value !== '' && value !== null)
  );

const wooApi: AxiosInstance = axios.create({
  baseURL: restBase,
  headers: {
    'Content-Type': 'application/json'
  },
  withCredentials: true
});

wooApi.interceptors.request.use((config) => {
  if (wooCredentials.consumerKey && wooCredentials.consumerSecret) {
    const token = toBase64(
      `${wooCredentials.consumerKey}:${wooCredentials.consumerSecret}`
    );
    config.headers.Authorization = `Basic ${token}`;
  }

  if (wooCredentials.jwtToken) {
    config.headers.Authorization = `Bearer ${wooCredentials.jwtToken}`;
  }

  return config;
});

export type Product = {
  id: number;
  name: string;
  slug: string;
  description?: string;
  short_description?: string;
  price?: string;
  regular_price?: string;
  images?: { id: number; src: string; alt: string }[];
  categories: { id: number; name: string; slug: string }[];
  on_sale: boolean;
  average_rating?: string;
  rating_count?: number;
  stock_status?: string;
};

export const WooCommerceAPI = {
  getProducts: async (params?: Record<string, unknown>) => {
    const { data } = await wooApi.get('/wc/v3/products', {
      params: sanitizeParams({
        per_page: 12,
        status: 'publish',
        ...params
      })
    });
    return data as Product[];
  },
  getProductBySlug: async (slug: string) => {
    const { data } = await wooApi.get('/wc/v3/products', {
      params: sanitizeParams({ slug })
    });
    return (data as Product[])[0] ?? null;
  },
  getCategories: async () => {
    const { data } = await wooApi.get('/wc/v3/products/categories');
    return data;
  },
  searchProducts: async (term: string) => {
    if (!term) return [];
    const { data } = await wooApi.get('/wc/v3/products', {
      params: sanitizeParams({ search: term, per_page: 6 })
    });
    return data as Product[];
  },
  getFeaturedProducts: async () => {
    const { data } = await wooApi.get('/wc/v3/products', {
      params: sanitizeParams({ featured: true, per_page: 8 })
    });
    return data as Product[];
  },
  getCart: async () => {
    const { data } = await wooApi.get('/wc/store/v1/cart');
    return data;
  },
  addToCart: async (payload: { id: number; quantity?: number; variation_id?: number }) => {
    const { data } = await wooApi.post('/wc/store/v1/cart/add-item', payload);
    return data;
  },
  updateCartItem: async (key: string, quantity: number) => {
    const { data } = await wooApi.post('/wc/store/v1/cart/update-item', {
      key,
      quantity
    });
    return data;
  },
  removeCartItem: async (key: string) => {
    const { data } = await wooApi.post('/wc/store/v1/cart/remove-item', { key });
    return data;
  },
  createOrder: async (payload: Record<string, unknown>) => {
    const { data } = await wooApi.post('/wc/v3/orders', payload);
    return data;
  },
  login: async (username: string, password: string) => {
    const { data } = await wooApi.post('/jwt-auth/v1/token', {
      username,
      password
    });
    wooCredentials.jwtToken = data?.token;
    return data;
  },
  register: async (payload: Record<string, unknown>) => {
    const { data } = await wooApi.post('/wc/v3/customers', payload);
    return data;
  },
  getOrders: async (customerId: number) => {
    const { data } = await wooApi.get('/wc/v3/orders', {
      params: sanitizeParams({ customer: customerId })
    });
    return data;
  }
};

export const requestHandlers = {
  handleError: (error: unknown) => {
    if (axios.isAxiosError(error)) {
      const message =
        error.response?.data?.message || 'Unable to reach WooCommerce API';
      console.error('WooCommerce API error', message, error.response?.data);
      return message;
    }
    const fallbackMessage = error instanceof Error ? error.message : 'Unexpected error';
    console.error('WooCommerce API error', fallbackMessage, error);
    return fallbackMessage;
  }
};

export const setWooCommerceToken = (token?: string) => {
  wooCredentials.jwtToken = token;
};
