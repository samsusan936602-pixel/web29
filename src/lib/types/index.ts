export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  longDescription?: string;
  price: number;
  compareAtPrice?: number;
  sku: string;
  category: string;
  subcategory?: string;
  images: string[];
  specs: { label: string; value: string }[];
  material?: string;
  variants?: {
    name: string;
    options: string[];
  }[];
  rating: number;
  reviewCount: number;
  tags: string[];
  featured?: boolean;
  bestSeller?: boolean;
  sourceUrl?: string;
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  image: string;
  subcategories?: { slug: string; name: string }[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariant?: Record<string, string>;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  createdAt: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
