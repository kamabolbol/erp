/**
 * Logic: Analytics Logic
 * Pure functions for business analytics and calculations
 * Uses FP patterns: map, filter, reduce, pipe, monads
 */
import type { Product, OrderWithProduct, DomainError } from '../domain';
import { Result } from '../utils';
/**
 * Calculate revenue for an order (with product info)
 * Pure function
 */
export declare const calculateOrderRevenue: (enriched: OrderWithProduct) => number;
/**
 * Calculate total revenue from multiple enriched orders
 * FP reduce pattern: accumulate sum
 */
export declare const calculateTotalRevenue: (enrichedOrders: readonly OrderWithProduct[]) => number;
/**
 * Find best selling product (most ordered)
 * Returns the product with highest total quantity ordered
 * Pure function using reduce
 */
export declare const findBestSellingProduct: (enrichedOrders: readonly OrderWithProduct[]) => Result<Product, DomainError>;
/**
 * Filter premium products (price > threshold)
 * Pure FP filter pattern
 */
export declare const filterPremiumProducts: (minPrice: number) => (products: readonly Product[]) => Product[];
/**
 * Calculate average order value
 * Pure function: total revenue / order count
 */
export declare const calculateAverageOrderValue: (enrichedOrders: readonly OrderWithProduct[]) => number;
/**
 * Get products used in orders
 * Deduplicate: return unique products from enriched orders
 * Pure function
 */
export declare const getProductsInOrders: (enrichedOrders: readonly OrderWithProduct[]) => Product[];
//# sourceMappingURL=analyticsLogic.d.ts.map