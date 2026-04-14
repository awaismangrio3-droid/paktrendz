import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Address {
    province: string;
    city: string;
    postalCode: string;
    fullName: string;
    addressLine1: string;
    addressLine2: string;
    phone: string;
}
export type Timestamp = bigint;
export interface TrackingEvent {
    status: OrderStatus;
    note: string;
    timestamp: Timestamp;
}
export type CartId = string;
export interface OrderItem {
    variantDesc?: string;
    productId: ProductId;
    productName: string;
    variantId?: bigint;
    quantity: bigint;
    unitPrice: bigint;
    totalPrice: bigint;
    productImage: string;
}
export interface UpdateProductInput {
    id: ProductId;
    seo?: SeoData;
    name?: string;
    tags?: Array<string>;
    description?: string;
    variants?: Array<ProductVariant>;
    isFeatured?: boolean;
    isBestseller?: boolean;
    category?: Category;
    isNew?: boolean;
    price?: bigint;
    images?: Array<string>;
}
export interface RegisterInput {
    password: string;
    name: string;
    email: string;
    phone: string;
}
export interface CreateOrderInput {
    customerName: string;
    paymentMethod: PaymentMethod;
    customerPhone: string;
    userId?: UserId;
    notes: string;
    shippingAddress: Address;
    items: Array<OrderItem>;
    customerEmail: string;
}
export type ReviewId = bigint;
export interface Cart {
    id: CartId;
    userId?: UserId;
    createdAt: Timestamp;
    updatedAt: Timestamp;
    items: Array<CartItem>;
}
export interface CreateReviewInput {
    productId: ProductId;
    comment: string;
    rating: bigint;
}
export interface LoginInput {
    password: string;
    email: string;
}
export interface Review {
    id: ReviewId;
    userName: string;
    userId: UserId;
    createdAt: Timestamp;
    productId: ProductId;
    isVerifiedPurchase: boolean;
    comment: string;
    rating: bigint;
    helpfulCount: bigint;
}
export interface UpdateCartItemInput {
    productId: ProductId;
    variantId?: bigint;
    quantity: bigint;
    cartId: CartId;
}
export interface PublicUser {
    id: UserId;
    name: string;
    role: UserRole;
    email: string;
    addresses: Array<Address>;
    orderIds: Array<OrderId>;
    phone: string;
    wishlist: Array<ProductId>;
}
export interface ProductVariant {
    id: bigint;
    color?: string;
    size?: string;
    priceDelta: bigint;
    stock: bigint;
    material?: string;
}
export interface ProductFilter {
    minRating?: number;
    tags?: Array<string>;
    maxPrice?: bigint;
    searchTerm?: string;
    isFeatured?: boolean;
    isBestseller?: boolean;
    category?: Category;
    minPrice?: bigint;
    isNew?: boolean;
}
export interface Order {
    id: OrderId;
    trackingTimeline: Array<TrackingEvent>;
    customerName: string;
    status: OrderStatus;
    paymentMethod: PaymentMethod;
    customerPhone: string;
    userId?: UserId;
    createdAt: Timestamp;
    shippingFee: bigint;
    updatedAt: Timestamp;
    totalAmount: bigint;
    notes: string;
    shippingAddress: Address;
    items: Array<OrderItem>;
    customerEmail: string;
    subtotal: bigint;
}
export interface CreateProductInput {
    seo: SeoData;
    name: string;
    tags: Array<string>;
    description: string;
    variants: Array<ProductVariant>;
    isFeatured: boolean;
    isBestseller: boolean;
    category: Category;
    isNew: boolean;
    price: bigint;
    images: Array<string>;
}
export type UserId = Principal;
export interface UpdateOrderStatusInput {
    status: OrderStatus;
    note: string;
    orderId: OrderId;
}
export interface SeoData {
    metaDesc: string;
    slug: string;
    metaTitle: string;
}
export interface UpdateProfileInput {
    name?: string;
    phone?: string;
}
export interface AddToCartInput {
    productId: ProductId;
    variantId?: bigint;
    quantity: bigint;
    cartId: CartId;
}
export type ProductId = bigint;
export interface CartItem {
    priceSnapshot: bigint;
    variantDesc?: string;
    productId: ProductId;
    productName: string;
    variantId?: bigint;
    quantity: bigint;
    productImage: string;
}
export type OrderId = bigint;
export interface Product {
    id: ProductId;
    seo: SeoData;
    name: string;
    createdAt: Timestamp;
    tags: Array<string>;
    description: string;
    variants: Array<ProductVariant>;
    updatedAt: Timestamp;
    totalStock: bigint;
    isFeatured: boolean;
    isBestseller: boolean;
    category: Category;
    rating: number;
    isNew: boolean;
    price: bigint;
    reviewCount: bigint;
    images: Array<string>;
}
export enum Category {
    Food = "Food",
    Kids = "Kids",
    HomeAndLiving = "HomeAndLiving",
    Fashion = "Fashion",
    Beauty = "Beauty",
    PetSupplies = "PetSupplies",
    Electronics = "Electronics",
    Sports = "Sports"
}
export enum OrderStatus {
    Packed = "Packed",
    Delivered = "Delivered",
    Confirmed = "Confirmed",
    Cancelled = "Cancelled",
    Shipped = "Shipped",
    OutForDelivery = "OutForDelivery"
}
export enum PaymentMethod {
    Card = "Card",
    BankTransfer = "BankTransfer",
    JazzCash = "JazzCash",
    CashOnDelivery = "CashOnDelivery",
    EasyPaisa = "EasyPaisa"
}
export enum UserRole {
    Customer = "Customer",
    Admin = "Admin"
}
export interface backendInterface {
    addMyAddress(address: Address): Promise<PublicUser | null>;
    addToCart(input: AddToCartInput): Promise<Cart>;
    adminOverview(): Promise<{
        isAdminCaller: boolean;
        totalUsers: bigint;
    }>;
    cancelOrder(orderId: OrderId): Promise<Order | null>;
    clearCart(cartId: CartId): Promise<void>;
    createOrder(input: CreateOrderInput): Promise<Order>;
    createProduct(input: CreateProductInput): Promise<Product>;
    createReview(input: CreateReviewInput): Promise<Review>;
    deleteProduct(id: ProductId): Promise<boolean>;
    deleteReview(reviewId: ReviewId): Promise<boolean>;
    getAdminOverview(): Promise<{
        totalProducts: bigint;
        totalOrders: bigint;
        recentOrderIds: Array<bigint>;
        totalRevenue: bigint;
        totalCustomers: bigint;
    }>;
    getBestsellers(limit: bigint): Promise<Array<Product>>;
    getCart(cartId: CartId): Promise<Cart | null>;
    getFeaturedProducts(limit: bigint): Promise<Array<Product>>;
    getMyOrders(): Promise<Array<Order>>;
    getMyProfile(): Promise<PublicUser | null>;
    getOrder(id: OrderId): Promise<Order | null>;
    getProduct(id: ProductId): Promise<Product | null>;
    getProductBySlug(slug: string): Promise<Product | null>;
    getProductReviews(productId: ProductId): Promise<Array<Review>>;
    getProductsByCategory(category: Category): Promise<Array<Product>>;
    getUserById(id: UserId): Promise<PublicUser | null>;
    initAdmin(): Promise<boolean>;
    isAdmin(caller: UserId): Promise<boolean>;
    listAllOrders(page: bigint, pageSize: bigint): Promise<Array<Order>>;
    listAllUsers(page: bigint, pageSize: bigint): Promise<Array<PublicUser>>;
    listProducts(filter: ProductFilter | null, page: bigint, pageSize: bigint): Promise<Array<Product>>;
    login(input: LoginInput): Promise<{
        __kind__: "ok";
        ok: PublicUser;
    } | {
        __kind__: "invalidCredentials";
        invalidCredentials: null;
    }>;
    markReviewHelpful(reviewId: ReviewId): Promise<Review | null>;
    mergeGuestCart(guestCartId: CartId): Promise<Cart>;
    register(input: RegisterInput): Promise<{
        __kind__: "ok";
        ok: PublicUser;
    } | {
        __kind__: "emailTaken";
        emailTaken: null;
    } | {
        __kind__: "invalidInput";
        invalidInput: string;
    }>;
    removeFromCart(cartId: CartId, productId: ProductId, variantId: bigint | null): Promise<Cart>;
    seedInitialProducts(): Promise<bigint>;
    toggleWishlist(productId: ProductId, add: boolean): Promise<PublicUser | null>;
    updateCartItem(input: UpdateCartItemInput): Promise<Cart>;
    updateMyProfile(input: UpdateProfileInput): Promise<PublicUser | null>;
    updateOrderStatus(input: UpdateOrderStatusInput): Promise<Order | null>;
    updateProduct(input: UpdateProductInput): Promise<Product | null>;
}
