/**
 * Logic: Analytics Logic
 * Pure functions for business analytics and calculations
 * Uses FP patterns: map, filter, reduce, pipe, monads
 */
import type { Order, Product, OrderWithProduct, DomainError } from '../domain';
import { Result, ok, err } from '../utils';

/**
 * Calculate revenue for an order (with product info)
 * Pure function
 */
export const calculateOrderRevenue = (enriched: OrderWithProduct): number =>
  enriched.order.quantity * enriched.product.price;

/**
 * Calculate total revenue from multiple enriched orders
 * FP reduce pattern: accumulate sum
 */
export const calculateTotalRevenue = (enrichedOrders: readonly OrderWithProduct[]): number =>
  enrichedOrders.reduce((total, enriched) => total + calculateOrderRevenue(enriched), 0);

/**
 * Find best selling product (most ordered)
 * Returns the product with highest total quantity ordered
 * Pure function using reduce
 */
export const findBestSellingProduct = (enrichedOrders: readonly OrderWithProduct[]): Result<Product, DomainError> => {
  if (enrichedOrders.length === 0) {
    return err({ type: 'CALCULATION_ERROR', reason: 'No orders to analyze' } as DomainError);
  }

  // Group by product, sum quantities, find max
  const productTotals = enrichedOrders.reduce(
    (acc, enriched) => {
      const existingTotal = acc.get(enriched.product.id) || 0;
      return acc.set(enriched.product.id, existingTotal + enriched.order.quantity);
    },
    new Map<number, number>()
  );

  let maxProductId = -1;
  let maxQuantity = 0;

  productTotals.forEach((qty, productId) => {
    if (qty > maxQuantity) {
      maxQuantity = qty;
      maxProductId = productId;
    }
  });

  const bestProduct = enrichedOrders.find((e) => e.product.id === maxProductId)?.product;
  return bestProduct ? ok(bestProduct) : err({ type: 'CALCULATION_ERROR', reason: 'Could not find best seller' } as DomainError);
};

/**
 * Filter premium products (price > threshold)
 * Pure FP filter pattern
 */
export const filterPremiumProducts = (minPrice: number) => (products: readonly Product[]): Product[] =>
  products.filter((p) => p.price > minPrice);

/**
 * Calculate average order value
 * Pure function: total revenue / order count
 */
export const calculateAverageOrderValue = (enrichedOrders: readonly OrderWithProduct[]): number => {
  if (enrichedOrders.length === 0) return 0;
  const totalRevenue = calculateTotalRevenue(enrichedOrders);
  return totalRevenue / enrichedOrders.length;
};

/**
 * Get products used in orders
 * Deduplicate: return unique products from enriched orders
 * Pure function
 */
export const getProductsInOrders = (enrichedOrders: readonly OrderWithProduct[]): Product[] => {
  const productIds = new Set<number>();
  const products: Product[] = [];

  for (const enriched of enrichedOrders) {
    if (!productIds.has(enriched.product.id)) {
      productIds.add(enriched.product.id);
      products.push(enriched.product);
    }
  }

  return products;
};
