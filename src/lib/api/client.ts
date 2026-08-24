import type { Product, User, ApiResponse, PaginatedResponse } from "@/lib/types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "/api";

async function apiRequest<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

export const api = {
  // Auth
  login: (email: string, password: string) =>
    apiRequest<ApiResponse<{ token: string; user: User }>>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  register: (data: { email: string; password: string; firstName: string; lastName: string }) =>
    apiRequest<ApiResponse<{ token: string; user: User }>>("/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  logout: () => apiRequest<ApiResponse<null>>("/auth/logout", { method: "POST" }),

  // Products
  getProducts: (params?: { category?: string; page?: number; limit?: number; sort?: string; search?: string }) => {
    const query = new URLSearchParams();
    if (params?.category) query.set("category", params.category);
    if (params?.page) query.set("page", String(params.page));
    if (params?.limit) query.set("limit", String(params.limit));
    if (params?.sort) query.set("sort", params.sort);
    if (params?.search) query.set("search", params.search);
    return apiRequest<PaginatedResponse<Product>>(`/products?${query.toString()}`);
  },

  getProduct: (slug: string) =>
    apiRequest<ApiResponse<{ product: Product; related: Product[] }>>(`/products/${slug}`),

  // Cart
  getCart: () => apiRequest<ApiResponse<{ items: any[] }>>("/cart", { method: "GET" }),
  addToCart: (productId: string, quantity: number, variant?: Record<string, string>) =>
    apiRequest<ApiResponse<{ items: any[] }>>("/cart/add", {
      method: "POST",
      body: JSON.stringify({ productId, quantity, variant }),
    }),
  updateCart: (productId: string, quantity: number) =>
    apiRequest<ApiResponse<{ items: any[] }>>("/cart/update", {
      method: "POST",
      body: JSON.stringify({ productId, quantity }),
    }),

  // Checkout
  checkout: (data: {
    email: string;
    shipping: any;
    payment: any;
    items: any[];
  }) =>
    apiRequest<ApiResponse<{ orderId: string; status: string }>>("/checkout", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  // User
  getProfile: () => apiRequest<ApiResponse<User>>("/user/profile"),
  updateProfile: (data: Partial<User>) =>
    apiRequest<ApiResponse<User>>("/user/profile", {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
};
