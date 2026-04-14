import type {
  AddToCartInput,
  Address,
  Cart,
  CreateOrderInput,
  CreateProductInput,
  CreateReviewInput,
  LoginInput,
  Order,
  Product,
  ProductFilter,
  PublicUser,
  RegisterInput,
  Review,
  UpdateCartItemInput,
  UpdateOrderStatusInput,
  UpdateProductInput,
  UpdateProfileInput,
  UserId,
} from "../types";
import type { Category } from "../types";
import { useBackend } from "./use-backend";

// Products
export function useListProducts() {
  const { actor, isFetching } = useBackend();
  return {
    isFetching,
    listProducts: (
      filter: ProductFilter | null,
      page: bigint,
      pageSize: bigint,
    ): Promise<Product[]> =>
      actor?.listProducts(filter, page, pageSize) ?? Promise.resolve([]),
    getFeaturedProducts: (limit: bigint): Promise<Product[]> =>
      actor?.getFeaturedProducts(limit) ?? Promise.resolve([]),
    getBestsellers: (limit: bigint): Promise<Product[]> =>
      actor?.getBestsellers(limit) ?? Promise.resolve([]),
    getProduct: (id: bigint): Promise<Product | null> =>
      actor?.getProduct(id) ?? Promise.resolve(null),
    getProductBySlug: (slug: string): Promise<Product | null> =>
      actor?.getProductBySlug(slug) ?? Promise.resolve(null),
    getProductsByCategory: (category: Category): Promise<Product[]> =>
      actor?.getProductsByCategory(category) ?? Promise.resolve([]),
    seedInitialProducts: (): Promise<bigint> => {
      if (!actor) throw new Error("No actor");
      return actor.seedInitialProducts();
    },
  };
}

// Reviews
export function useReviews() {
  const { actor } = useBackend();
  return {
    getProductReviews: (productId: bigint): Promise<Review[]> =>
      actor?.getProductReviews(productId) ?? Promise.resolve([]),
    createReview: (input: CreateReviewInput): Promise<Review> => {
      if (!actor) throw new Error("No actor");
      return actor.createReview(input);
    },
    markReviewHelpful: (reviewId: bigint): Promise<Review | null> => {
      if (!actor) throw new Error("No actor");
      return actor.markReviewHelpful(reviewId);
    },
    deleteReview: (reviewId: bigint): Promise<boolean> => {
      if (!actor) throw new Error("No actor");
      return actor.deleteReview(reviewId);
    },
  };
}

// Orders
export function useOrders() {
  const { actor } = useBackend();
  return {
    getMyOrders: (): Promise<Order[]> =>
      actor?.getMyOrders() ?? Promise.resolve([]),
    getOrder: (id: bigint): Promise<Order | null> =>
      actor?.getOrder(id) ?? Promise.resolve(null),
    createOrder: (input: CreateOrderInput): Promise<Order> => {
      if (!actor) throw new Error("No actor");
      return actor.createOrder(input);
    },
    cancelOrder: (orderId: bigint): Promise<Order | null> => {
      if (!actor) throw new Error("No actor");
      return actor.cancelOrder(orderId);
    },
    listAllOrders: (page: bigint, pageSize: bigint): Promise<Order[]> =>
      actor?.listAllOrders(page, pageSize) ?? Promise.resolve([]),
    updateOrderStatus: (
      input: UpdateOrderStatusInput,
    ): Promise<Order | null> => {
      if (!actor) throw new Error("No actor");
      return actor.updateOrderStatus(input);
    },
  };
}

// Cart
export function useCartBackend() {
  const { actor } = useBackend();
  return {
    getCart: (cartId: string): Promise<Cart | null> =>
      actor?.getCart(cartId) ?? Promise.resolve(null),
    addToCart: (input: AddToCartInput): Promise<Cart> => {
      if (!actor) throw new Error("No actor");
      return actor.addToCart(input);
    },
    updateCartItem: (input: UpdateCartItemInput): Promise<Cart> => {
      if (!actor) throw new Error("No actor");
      return actor.updateCartItem(input);
    },
    removeFromCart: (
      cartId: string,
      productId: bigint,
      variantId: bigint | null,
    ): Promise<Cart> => {
      if (!actor) throw new Error("No actor");
      return actor.removeFromCart(cartId, productId, variantId);
    },
    clearCart: (cartId: string): Promise<void> => {
      if (!actor) throw new Error("No actor");
      return actor.clearCart(cartId);
    },
    mergeGuestCart: (guestCartId: string): Promise<Cart> => {
      if (!actor) throw new Error("No actor");
      return actor.mergeGuestCart(guestCartId);
    },
  };
}

// Auth
export function useAuth() {
  const { actor, isFetching } = useBackend();
  return {
    isFetching,
    login: (input: LoginInput) => {
      if (!actor) throw new Error("No actor");
      return actor.login(input);
    },
    register: (input: RegisterInput) => {
      if (!actor) throw new Error("No actor");
      return actor.register(input);
    },
    getMyProfile: (): Promise<PublicUser | null> =>
      actor?.getMyProfile() ?? Promise.resolve(null),
    updateMyProfile: (
      input: UpdateProfileInput,
    ): Promise<PublicUser | null> => {
      if (!actor) throw new Error("No actor");
      return actor.updateMyProfile(input);
    },
    addMyAddress: (address: Address): Promise<PublicUser | null> => {
      if (!actor) throw new Error("No actor");
      return actor.addMyAddress(address);
    },
    toggleWishlist: (
      productId: bigint,
      add: boolean,
    ): Promise<PublicUser | null> => {
      if (!actor) throw new Error("No actor");
      return actor.toggleWishlist(productId, add);
    },
    getUserById: (id: UserId): Promise<PublicUser | null> =>
      actor?.getUserById(id) ?? Promise.resolve(null),
    listAllUsers: (page: bigint, pageSize: bigint): Promise<PublicUser[]> =>
      actor?.listAllUsers(page, pageSize) ?? Promise.resolve([]),
  };
}

// Admin Products
export function useAdminProducts() {
  const { actor } = useBackend();
  return {
    createProduct: (input: CreateProductInput): Promise<Product> => {
      if (!actor) throw new Error("No actor");
      return actor.createProduct(input);
    },
    updateProduct: (input: UpdateProductInput): Promise<Product | null> => {
      if (!actor) throw new Error("No actor");
      return actor.updateProduct(input);
    },
    deleteProduct: (id: bigint): Promise<boolean> => {
      if (!actor) throw new Error("No actor");
      return actor.deleteProduct(id);
    },
  };
}
