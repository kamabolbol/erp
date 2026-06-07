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
export const getAllProducts = (): readonly Product[] => [
  { id: 1, name: 'Laptop', price: 3000 },
  { id: 2, name: 'Mouse', price: 50 },
  { id: 3, name: 'Keyboard', price: 150 },
];

/**
 * Get product by ID
 * Returns the product or null if not found
 */
export const getProductById = (productId: number): Product | null => {
  const products = getAllProducts();
  return products.find((p) => p.id === productId) ?? null;
};
