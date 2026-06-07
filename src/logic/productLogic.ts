/**
 * Logic: Product Logic
 * Pure functions for product-related business logic
 * Uses FP patterns: filter, compose, immutability
 */
import type { Product } from '../domain';
import { Option, some, none, fromNullable } from '../utils';

/**
 * Filter products above a price threshold
 * Pure function: no side effects, input doesn't change
 */
export const filterProductsByPrice = (minPrice: number) => (products: readonly Product[]): Product[] =>
  products.filter((p) => p.price > minPrice);

/**
 * Get product name by ID from a product list
 * Returns Option<string> - None if not found, Some(name) if found
 * Pure FP error handling without try-catch
 */
export const getProductNameById = (productId: number) => (products: readonly Product[]): Option<string> => {
  const product = products.find((p) => p.id === productId);
  return fromNullable(product?.name);
};

/**
 * Find the most expensive product
 * Pure function: safe with empty arrays
 */
export const findMostExpensiveProduct = (products: readonly Product[]): Option<Product> =>
  products.length === 0
    ? none()
    : some(products.reduce((max, p) => (p.price > max.price ? p : max)));

/**
 * Get all product names as a list
 * FP map pattern
 */
export const getProductNames = (products: readonly Product[]): string[] =>
  products.map((p) => p.name);

/**
 * Count products by a predicate
 * FP reduce pattern
 */
export const countProductsWhere = (predicate: (p: Product) => boolean) => (products: readonly Product[]): number =>
  products.reduce((count, p) => (predicate(p) ? count + 1 : count), 0);
