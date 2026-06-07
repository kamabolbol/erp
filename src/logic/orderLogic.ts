/**
 * Logic: Order Logic
 * Pure functions for order-related business logic
 * Uses FP patterns: map, reduce, Option, Result monads
 */
import type { Order, OrderWithProduct, Product, DomainError } from '../domain';
import { Option, Result, some, none, fromNullable, ok, err } from '../utils';

/**
 * Filter orders by product ID
 * Pure function
 */
export const filterOrdersByProductId = (productId: number) => (orders: readonly Order[]): Order[] =>
  orders.filter((o) => o.productId === productId);

/**
 * Validate order quantity
 * Returns Result: Ok if valid, Err if invalid
 * Pure FP error handling
 */
export const validateOrderQuantity = (order: Order): Result<Order, DomainError> =>
  order.quantity > 0
    ? ok(order)
    : err({ type: 'INVALID_ORDER', reason: 'Quantity must be positive' } as DomainError);

/**
 * Enrich an order with its product data
 * Returns Result: Ok with enriched order, or Err if product not found
 * Pure function that combines order + product lookup
 */
export const enrichOrderWithProduct =
  (getProductFn: (id: number) => Product | null) =>
  (order: Order): Result<OrderWithProduct, DomainError> => {
    const product = getProductFn(order.productId);
    return product
      ? ok({ order, product })
      : err({ type: 'PRODUCT_NOT_FOUND', productId: order.productId } as DomainError);
  };

/**
 * Calculate line total: quantity * price
 * Pure function - works with enriched order
 */
export const calculateLineTotal = (enriched: OrderWithProduct): number =>
  enriched.order.quantity * enriched.product.price;

/**
 * Filter orders for a specific product
 */
export const getOrdersForProduct = (productId: number) => (orders: readonly Order[]): Option<Order[]> => {
  const filtered = orders.filter((o) => o.productId === productId);
  return filtered.length > 0 ? some(filtered) : none();
};

/**
 * Count total orders
 * FP reduce pattern
 */
export const countTotalOrders = (orders: readonly Order[]): number =>
  orders.reduce((count) => count + 1, 0);

/**
 * Sum all quantities
 * FP reduce pattern
 */
export const sumAllQuantities = (orders: readonly Order[]): number =>
  orders.reduce((total, o) => total + o.quantity, 0);
