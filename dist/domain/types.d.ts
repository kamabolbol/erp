/**
 * Domain: Core Types
 * Pure type definitions - NO LOGIC, NO SIDE EFFECTS
 */
/**
 * Product represents a sellable item
 * Immutable, serializable data structure
 */
export type Product = Readonly<{
    id: number;
    name: string;
    price: number;
}>;
/**
 * Order represents a customer purchase
 * Links a product to a quantity
 */
export type Order = Readonly<{
    id: number;
    productId: number;
    quantity: number;
}>;
/**
 * Enriched Order: an Order paired with its Product
 * Used in calculation pipelines
 */
export type OrderWithProduct = Readonly<{
    order: Order;
    product: Product;
}>;
/**
 * Sales Report: aggregated metrics
 */
export type SalesReport = Readonly<{
    totalRevenue: number;
    totalOrders: number;
    averageOrderValue: number;
    bestSellerProduct: Product | null;
    premiumProducts: Product[];
}>;
/**
 * Error types for Result<T, E>
 */
export type DomainError = {
    type: 'PRODUCT_NOT_FOUND';
    productId: number;
} | {
    type: 'INVALID_ORDER';
    reason: string;
} | {
    type: 'CALCULATION_ERROR';
    reason: string;
};
//# sourceMappingURL=types.d.ts.map