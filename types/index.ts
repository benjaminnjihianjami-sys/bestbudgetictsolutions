export type CategorySlug = "laptops" | "smartphones" | "cameras" | "accessories";

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  comparePrice?: number;
  stock: number;
  sku: string;
  images: string[];
  category: CategorySlug;
  brand: string;
  rating: number;
  reviewCount: number;
  isFeatured?: boolean;
  isBestseller?: boolean;
  specs: Record<string, string>;
};

export type CartItem = {
  product: Product;
  qty: number;
};

export type ApiResponse<T = unknown> = {
  success: boolean;
  message: string;
  data?: T;
};
