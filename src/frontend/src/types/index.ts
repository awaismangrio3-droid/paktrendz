import { Category, OrderStatus, PaymentMethod, UserRole } from "../backend.d";

export type {
  Product,
  ProductVariant,
  ProductFilter,
  CartItem,
  Cart,
  Order,
  OrderItem,
  TrackingEvent,
  Review,
  PublicUser,
  Address,
  SeoData,
  CreateProductInput,
  UpdateProductInput,
  CreateOrderInput,
  UpdateOrderStatusInput,
  CreateReviewInput,
  LoginInput,
  RegisterInput,
  UpdateProfileInput,
  AddToCartInput,
  UpdateCartItemInput,
} from "../backend.d";

export { Category, OrderStatus, PaymentMethod, UserRole };

export type ProductId = bigint;
export type OrderId = bigint;
export type ReviewId = bigint;
export type UserId = import("@icp-sdk/core/principal").Principal;
export type CartId = string;
export type Timestamp = bigint;

// Frontend-only cart item (for Zustand store, includes full product info)
export interface LocalCartItem {
  productId: bigint;
  productName: string;
  productImage: string;
  variantId?: bigint;
  variantDesc?: string;
  quantity: number;
  unitPrice: number; // PKR, converted from bigint
}

// Frontend-only user session
export interface UserSession {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  wishlist: bigint[];
}

// Search/filter state for frontend
export interface FrontendFilter {
  searchTerm?: string;
  category?: Category;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  isBestseller?: boolean;
  isNew?: boolean;
  tags?: string[];
}

export type SortOption = "newest" | "price_low" | "price_high" | "rating";

export type Language = "en" | "ur";
export type Theme = "light" | "dark";
