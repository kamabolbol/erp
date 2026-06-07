/**
 * Data: Product Provider
 * Pure function that returns immutable product data
 * NO BUSINESS LOGIC - just data
 */
import type { Product } from '../domain';
/**
 * Returns all products as immutable data
 * Pure function: always returns same result, no side effects
 */
export declare const getAllProducts: () => readonly Product[];
/**
 * Get product by ID
 * Returns the product or null if not found
 */
export declare const getProductById: (productId: number) => Product | null;
//# sourceMappingURL=products.d.ts.map