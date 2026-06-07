"use strict";
/**
 * Unit Tests: Business Logic (Pure Functions)
 *
 * Tests demonstrate why pure functions are ideal for testing:
 * - Given same inputs, always same outputs
 * - No database setup, no mocking needed
 * - 100% predictable behavior
 */
Object.defineProperty(exports, "__esModule", { value: true });
const productLogic_1 = require("../logic/productLogic");
const orderLogic_1 = require("../logic/orderLogic");
const analyticsLogic_1 = require("../logic/analyticsLogic");
// Test data: immutable, reusable
const testProducts = [
    { id: 1, name: 'Laptop', price: 1000 },
    { id: 2, name: 'Mouse', price: 50 },
    { id: 3, name: 'Monitor', price: 300 },
];
const testOrders = [
    { id: 1, productId: 1, quantity: 2 },
    { id: 2, productId: 2, quantity: 10 },
    { id: 3, productId: 3, quantity: 1 },
];
const getProductById = (id) => testProducts.find((p) => p.id === id) ?? null;
describe('Product Logic', () => {
    describe('filterProductsByPrice', () => {
        it('should filter products above price threshold', () => {
            const result = (0, productLogic_1.filterProductsByPrice)(100)(testProducts);
            expect(result).toHaveLength(2);
            expect(result[0].name).toBe('Laptop');
            expect(result[1].name).toBe('Monitor');
        });
        it('should return empty array if no products match', () => {
            const result = (0, productLogic_1.filterProductsByPrice)(2000)(testProducts);
            expect(result).toHaveLength(0);
        });
    });
    describe('findMostExpensiveProduct', () => {
        it('should find most expensive product', () => {
            const result = (0, productLogic_1.findMostExpensiveProduct)(testProducts);
            expect(result.isSome()).toBe(true);
            expect(result.getOrElse(null)?.name).toBe('Laptop');
        });
        it('should return None for empty array', () => {
            const result = (0, productLogic_1.findMostExpensiveProduct)([]);
            expect(result.isNone()).toBe(true);
        });
    });
    describe('getProductNames', () => {
        it('should extract all product names', () => {
            const result = (0, productLogic_1.getProductNames)(testProducts);
            expect(result).toEqual(['Laptop', 'Mouse', 'Monitor']);
        });
        it('should return empty array for no products', () => {
            const result = (0, productLogic_1.getProductNames)([]);
            expect(result).toHaveLength(0);
        });
    });
    describe('countProductsWhere', () => {
        it('should count products matching predicate', () => {
            const count = (0, productLogic_1.countProductsWhere)((p) => p.price > 100)(testProducts);
            expect(count).toBe(2);
        });
        it('should return 0 if no products match', () => {
            const count = (0, productLogic_1.countProductsWhere)((p) => p.price > 5000)(testProducts);
            expect(count).toBe(0);
        });
    });
});
describe('Order Logic', () => {
    describe('filterOrdersByProductId', () => {
        it('should filter orders by product ID', () => {
            const result = (0, orderLogic_1.filterOrdersByProductId)(1)(testOrders);
            expect(result).toHaveLength(1);
            expect(result[0].productId).toBe(1);
        });
        it('should return empty array if no orders match', () => {
            const result = (0, orderLogic_1.filterOrdersByProductId)(999)(testOrders);
            expect(result).toHaveLength(0);
        });
    });
    describe('validateOrderQuantity', () => {
        it('should accept valid order', () => {
            const validOrder = { id: 1, productId: 1, quantity: 5 };
            const result = (0, orderLogic_1.validateOrderQuantity)(validOrder);
            expect(result.isOk()).toBe(true);
            expect(result.value).toEqual(validOrder);
        });
        it('should reject order with zero quantity', () => {
            const invalidOrder = { id: 1, productId: 1, quantity: 0 };
            const result = (0, orderLogic_1.validateOrderQuantity)(invalidOrder);
            expect(result.isErr()).toBe(true);
        });
        it('should reject order with negative quantity', () => {
            const invalidOrder = { id: 1, productId: 1, quantity: -5 };
            const result = (0, orderLogic_1.validateOrderQuantity)(invalidOrder);
            expect(result.isErr()).toBe(true);
        });
    });
    describe('enrichOrderWithProduct', () => {
        it('should enrich order with product', () => {
            const order = { id: 1, productId: 1, quantity: 2 };
            const result = (0, orderLogic_1.enrichOrderWithProduct)(getProductById)(order);
            expect(result.isOk()).toBe(true);
            const enriched = result.value;
            expect(enriched.product.name).toBe('Laptop');
            expect(enriched.order.quantity).toBe(2);
        });
        it('should return error if product not found', () => {
            const order = { id: 1, productId: 999, quantity: 2 };
            const result = (0, orderLogic_1.enrichOrderWithProduct)(getProductById)(order);
            expect(result.isErr()).toBe(true);
        });
    });
    describe('sumAllQuantities', () => {
        it('should sum all order quantities', () => {
            const result = (0, orderLogic_1.sumAllQuantities)(testOrders);
            expect(result).toBe(13); // 2 + 10 + 1
        });
        it('should return 0 for empty orders', () => {
            const result = (0, orderLogic_1.sumAllQuantities)([]);
            expect(result).toBe(0);
        });
    });
});
describe('Analytics Logic', () => {
    // Create enriched orders for testing
    const enrichedOrders = [
        { order: { id: 1, productId: 1, quantity: 2 }, product: testProducts[0] },
        { order: { id: 2, productId: 2, quantity: 10 }, product: testProducts[1] },
        { order: { id: 3, productId: 3, quantity: 1 }, product: testProducts[2] },
    ];
    describe('calculateOrderRevenue', () => {
        it('should calculate line total correctly', () => {
            const enriched = enrichedOrders[0];
            const revenue = (0, analyticsLogic_1.calculateOrderRevenue)(enriched);
            expect(revenue).toBe(2000); // 2 * 1000
        });
        it('should calculate different line totals', () => {
            const revenue1 = (0, analyticsLogic_1.calculateOrderRevenue)(enrichedOrders[0]);
            const revenue2 = (0, analyticsLogic_1.calculateOrderRevenue)(enrichedOrders[1]);
            expect(revenue1).toBe(2000);
            expect(revenue2).toBe(500);
        });
    });
    describe('calculateTotalRevenue', () => {
        it('should sum all order revenues', () => {
            const total = (0, analyticsLogic_1.calculateTotalRevenue)(enrichedOrders);
            expect(total).toBe(2800); // 2000 + 500 + 300
        });
        it('should return 0 for empty orders', () => {
            const total = (0, analyticsLogic_1.calculateTotalRevenue)([]);
            expect(total).toBe(0);
        });
    });
    describe('findBestSellingProduct', () => {
        it('should find product with highest total quantity', () => {
            const result = (0, analyticsLogic_1.findBestSellingProduct)(enrichedOrders);
            expect(result.isOk()).toBe(true);
            expect(result.value?.name).toBe('Mouse'); // 10 units ordered
        });
        it('should return error for empty orders', () => {
            const result = (0, analyticsLogic_1.findBestSellingProduct)([]);
            expect(result.isErr()).toBe(true);
        });
    });
    describe('filterPremiumProducts', () => {
        it('should filter products above threshold', () => {
            const premiumProducts = (0, analyticsLogic_1.filterPremiumProducts)(200)(testProducts);
            expect(premiumProducts).toHaveLength(2);
            expect(premiumProducts.map((p) => p.name)).toContain('Laptop');
            expect(premiumProducts.map((p) => p.name)).toContain('Monitor');
        });
        it('should return empty array if no premium products', () => {
            const premiumProducts = (0, analyticsLogic_1.filterPremiumProducts)(5000)(testProducts);
            expect(premiumProducts).toHaveLength(0);
        });
    });
    describe('calculateAverageOrderValue', () => {
        it('should calculate average revenue per order', () => {
            const avg = (0, analyticsLogic_1.calculateAverageOrderValue)(enrichedOrders);
            expect(avg).toBe(2800 / 3); // ~933.33
        });
        it('should return 0 for empty orders', () => {
            const avg = (0, analyticsLogic_1.calculateAverageOrderValue)([]);
            expect(avg).toBe(0);
        });
    });
});
//# sourceMappingURL=logic.test.js.map