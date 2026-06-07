/**
 * Unit Tests: Business Logic (Pure Functions)
 * 
 * Tests demonstrate why pure functions are ideal for testing:
 * - Given same inputs, always same outputs
 * - No database setup, no mocking needed
 * - 100% predictable behavior
 */

import type { Product, Order, OrderWithProduct } from '../domain';
import {
  filterProductsByPrice,
  findMostExpensiveProduct,
  getProductNames,
  countProductsWhere,
} from '../logic/productLogic';
import {
  filterOrdersByProductId,
  validateOrderQuantity,
  enrichOrderWithProduct,
  sumAllQuantities,
} from '../logic/orderLogic';
import {
  calculateOrderRevenue,
  calculateTotalRevenue,
  findBestSellingProduct,
  filterPremiumProducts,
  calculateAverageOrderValue,
} from '../logic/analyticsLogic';

// Test data: immutable, reusable
const testProducts: readonly Product[] = [
  { id: 1, name: 'Laptop', price: 1000 },
  { id: 2, name: 'Mouse', price: 50 },
  { id: 3, name: 'Monitor', price: 300 },
];

const testOrders: readonly Order[] = [
  { id: 1, productId: 1, quantity: 2 },
  { id: 2, productId: 2, quantity: 10 },
  { id: 3, productId: 3, quantity: 1 },
];

const getProductById = (id: number): Product | null =>
  testProducts.find((p) => p.id === id) ?? null;

describe('Product Logic', () => {
  describe('filterProductsByPrice', () => {
    it('should filter products above price threshold', () => {
      const result = filterProductsByPrice(100)(testProducts);
      expect(result).toHaveLength(2);
      expect(result[0].name).toBe('Laptop');
      expect(result[1].name).toBe('Monitor');
    });

    it('should return empty array if no products match', () => {
      const result = filterProductsByPrice(2000)(testProducts);
      expect(result).toHaveLength(0);
    });
  });

  describe('findMostExpensiveProduct', () => {
    it('should find most expensive product', () => {
      const result = findMostExpensiveProduct(testProducts);
      expect(result.isSome()).toBe(true);
      expect(result.getOrElse(null as any)?.name).toBe('Laptop');
    });

    it('should return None for empty array', () => {
      const result = findMostExpensiveProduct([]);
      expect(result.isNone()).toBe(true);
    });
  });

  describe('getProductNames', () => {
    it('should extract all product names', () => {
      const result = getProductNames(testProducts);
      expect(result).toEqual(['Laptop', 'Mouse', 'Monitor']);
    });

    it('should return empty array for no products', () => {
      const result = getProductNames([]);
      expect(result).toHaveLength(0);
    });
  });

  describe('countProductsWhere', () => {
    it('should count products matching predicate', () => {
      const count = countProductsWhere((p) => p.price > 100)(testProducts);
      expect(count).toBe(2);
    });

    it('should return 0 if no products match', () => {
      const count = countProductsWhere((p) => p.price > 5000)(testProducts);
      expect(count).toBe(0);
    });
  });
});

describe('Order Logic', () => {
  describe('filterOrdersByProductId', () => {
    it('should filter orders by product ID', () => {
      const result = filterOrdersByProductId(1)(testOrders);
      expect(result).toHaveLength(1);
      expect(result[0].productId).toBe(1);
    });

    it('should return empty array if no orders match', () => {
      const result = filterOrdersByProductId(999)(testOrders);
      expect(result).toHaveLength(0);
    });
  });

  describe('validateOrderQuantity', () => {
    it('should accept valid order', () => {
      const validOrder: Order = { id: 1, productId: 1, quantity: 5 };
      const result = validateOrderQuantity(validOrder);
      expect(result.isOk()).toBe(true);
      expect(result.value).toEqual(validOrder);
    });

    it('should reject order with zero quantity', () => {
      const invalidOrder: Order = { id: 1, productId: 1, quantity: 0 };
      const result = validateOrderQuantity(invalidOrder);
      expect(result.isErr()).toBe(true);
    });

    it('should reject order with negative quantity', () => {
      const invalidOrder: Order = { id: 1, productId: 1, quantity: -5 };
      const result = validateOrderQuantity(invalidOrder);
      expect(result.isErr()).toBe(true);
    });
  });

  describe('enrichOrderWithProduct', () => {
    it('should enrich order with product', () => {
      const order: Order = { id: 1, productId: 1, quantity: 2 };
      const result = enrichOrderWithProduct(getProductById)(order);
      expect(result.isOk()).toBe(true);
      const enriched = result.value!;
      expect(enriched.product.name).toBe('Laptop');
      expect(enriched.order.quantity).toBe(2);
    });

    it('should return error if product not found', () => {
      const order: Order = { id: 1, productId: 999, quantity: 2 };
      const result = enrichOrderWithProduct(getProductById)(order);
      expect(result.isErr()).toBe(true);
    });
  });

  describe('sumAllQuantities', () => {
    it('should sum all order quantities', () => {
      const result = sumAllQuantities(testOrders);
      expect(result).toBe(13); // 2 + 10 + 1
    });

    it('should return 0 for empty orders', () => {
      const result = sumAllQuantities([]);
      expect(result).toBe(0);
    });
  });
});

describe('Analytics Logic', () => {
  // Create enriched orders for testing
  const enrichedOrders: readonly OrderWithProduct[] = [
    { order: { id: 1, productId: 1, quantity: 2 }, product: testProducts[0] },
    { order: { id: 2, productId: 2, quantity: 10 }, product: testProducts[1] },
    { order: { id: 3, productId: 3, quantity: 1 }, product: testProducts[2] },
  ];

  describe('calculateOrderRevenue', () => {
    it('should calculate line total correctly', () => {
      const enriched = enrichedOrders[0];
      const revenue = calculateOrderRevenue(enriched);
      expect(revenue).toBe(2000); // 2 * 1000
    });

    it('should calculate different line totals', () => {
      const revenue1 = calculateOrderRevenue(enrichedOrders[0]);
      const revenue2 = calculateOrderRevenue(enrichedOrders[1]);
      expect(revenue1).toBe(2000);
      expect(revenue2).toBe(500);
    });
  });

  describe('calculateTotalRevenue', () => {
    it('should sum all order revenues', () => {
      const total = calculateTotalRevenue(enrichedOrders);
      expect(total).toBe(2800); // 2000 + 500 + 300
    });

    it('should return 0 for empty orders', () => {
      const total = calculateTotalRevenue([]);
      expect(total).toBe(0);
    });
  });

  describe('findBestSellingProduct', () => {
    it('should find product with highest total quantity', () => {
      const result = findBestSellingProduct(enrichedOrders);
      expect(result.isOk()).toBe(true);
      expect(result.value?.name).toBe('Mouse'); // 10 units ordered
    });

    it('should return error for empty orders', () => {
      const result = findBestSellingProduct([]);
      expect(result.isErr()).toBe(true);
    });
  });

  describe('filterPremiumProducts', () => {
    it('should filter products above threshold', () => {
      const premiumProducts = filterPremiumProducts(200)(testProducts);
      expect(premiumProducts).toHaveLength(2);
      expect(premiumProducts.map((p) => p.name)).toContain('Laptop');
      expect(premiumProducts.map((p) => p.name)).toContain('Monitor');
    });

    it('should return empty array if no premium products', () => {
      const premiumProducts = filterPremiumProducts(5000)(testProducts);
      expect(premiumProducts).toHaveLength(0);
    });
  });

  describe('calculateAverageOrderValue', () => {
    it('should calculate average revenue per order', () => {
      const avg = calculateAverageOrderValue(enrichedOrders);
      expect(avg).toBe(2800 / 3); // ~933.33
    });

    it('should return 0 for empty orders', () => {
      const avg = calculateAverageOrderValue([]);
      expect(avg).toBe(0);
    });
  });
});
