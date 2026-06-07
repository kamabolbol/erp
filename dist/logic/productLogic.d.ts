/**
 * Logic: Product Logic
 * Pure functions for product-related business logic
 * Uses FP patterns: filter, compose, immutability
 */
import type { Product } from '../domain';
import { Option } from '../utils';
/**
 * Filter products above a price threshold
 * Pure function: no side effects, input doesn't change
 */
export declare const filterProductsByPrice: (minPrice: number) => (products: readonly Product[]) => Product[];
/**
 * Get product name by ID from a product list
 * Returns Option<string> - None if not found, Some(name) if found
 * Pure FP error handling without try-catch
 */
export declare const getProductNameById: (productId: number) => (products: readonly Product[]) => Option<string>;
/**
 * Find the most expensive product
 * Pure function: safe with empty arrays
 */
export declare const findMostExpensiveProduct: (products: readonly Product[]) => Option<Product>;
/**
 * Get all product names as a list
 * FP map pattern
 */
export declare const getProductNames: (products: readonly Product[]) => string[];
/**
 * Count products by a predicate
 * FP reduce pattern
 */
export declare const countProductsWhere: (predicate: (p: Product) => boolean) => (products: readonly Product[]) => number;
//# sourceMappingURL=productLogic.d.ts.map