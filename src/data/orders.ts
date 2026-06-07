/**
 * Data: Orders Provider
 * Pure function that returns immutable order data
 * NO BUSINESS LOGIC - just data
 */
import type { Order } from '../domain';

/**
 * Returns all orders as immutable data
 * Pure function: always returns same result, no side effects
 */
export const getAllOrders = (): readonly Order[] => [
  { id: 1, productId: 1, quantity: 2 },
  { id: 2, productId: 2, quantity: 10 },
  { id: 3, productId: 3, quantity: 5 },
];
