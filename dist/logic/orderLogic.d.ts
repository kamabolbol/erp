/**
 * Logic: Order Logic
 * Pure functions for order-related business logic
 * Uses FP patterns: map, reduce, Option, Result monads
 */
import type { Order, OrderWithProduct, Product, DomainError } from '../domain';
import { Option, Result } from '../utils';
/**
 * Filter orders by product ID
 * Pure function
 */
export declare const filterOrdersByProductId: (productId: number) => (orders: readonly Order[]) => Order[];
/**
 * Validate order quantity
 * Returns Result: Ok if valid, Err if invalid
 * Pure FP error handling
 */
export declare const validateOrderQuantity: (order: Order) => Result<Order, DomainError>;
/**
 * Enrich an order with its product data
 * Returns Result: Ok with enriched order, or Err if product not found
 * Pure function that combines order + product lookup
 */
export declare const enrichOrderWithProduct: (getProductFn: (id: number) => Product | null) => (order: Order) => Result<OrderWithProduct, DomainError>;
/**
 * Calculate line total: quantity * price
 * Pure function - works with enriched order
 */
export declare const calculateLineTotal: (enriched: OrderWithProduct) => number;
/**
 * Filter orders for a specific product
 */
export declare const getOrdersForProduct: (productId: number) => (orders: readonly Order[]) => Option<Order[]>;
/**
 * Count total orders
 * FP reduce pattern
 */
export declare const countTotalOrders: (orders: readonly Order[]) => number;
/**
 * Sum all quantities
 * FP reduce pattern
 */
export declare const sumAllQuantities: (orders: readonly Order[]) => number;
//# sourceMappingURL=orderLogic.d.ts.map