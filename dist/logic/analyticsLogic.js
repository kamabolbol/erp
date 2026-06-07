"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProductsInOrders = exports.calculateAverageOrderValue = exports.filterPremiumProducts = exports.findBestSellingProduct = exports.calculateTotalRevenue = exports.calculateOrderRevenue = void 0;
const utils_1 = require("../utils");
/**
 * Calculate revenue for an order (with product info)
 * Pure function
 */
const calculateOrderRevenue = (enriched) => enriched.order.quantity * enriched.product.price;
exports.calculateOrderRevenue = calculateOrderRevenue;
/**
 * Calculate total revenue from multiple enriched orders
 * FP reduce pattern: accumulate sum
 */
const calculateTotalRevenue = (enrichedOrders) => enrichedOrders.reduce((total, enriched) => total + (0, exports.calculateOrderRevenue)(enriched), 0);
exports.calculateTotalRevenue = calculateTotalRevenue;
/**
 * Find best selling product (most ordered)
 * Returns the product with highest total quantity ordered
 * Pure function using reduce
 */
const findBestSellingProduct = (enrichedOrders) => {
    if (enrichedOrders.length === 0) {
        return (0, utils_1.err)({ type: 'CALCULATION_ERROR', reason: 'No orders to analyze' });
    }
    // Group by product, sum quantities, find max
    const productTotals = enrichedOrders.reduce((acc, enriched) => {
        const existingTotal = acc.get(enriched.product.id) || 0;
        return acc.set(enriched.product.id, existingTotal + enriched.order.quantity);
    }, new Map());
    let maxProductId = -1;
    let maxQuantity = 0;
    productTotals.forEach((qty, productId) => {
        if (qty > maxQuantity) {
            maxQuantity = qty;
            maxProductId = productId;
        }
    });
    const bestProduct = enrichedOrders.find((e) => e.product.id === maxProductId)?.product;
    return bestProduct ? (0, utils_1.ok)(bestProduct) : (0, utils_1.err)({ type: 'CALCULATION_ERROR', reason: 'Could not find best seller' });
};
exports.findBestSellingProduct = findBestSellingProduct;
/**
 * Filter premium products (price > threshold)
 * Pure FP filter pattern
 */
const filterPremiumProducts = (minPrice) => (products) => products.filter((p) => p.price > minPrice);
exports.filterPremiumProducts = filterPremiumProducts;
/**
 * Calculate average order value
 * Pure function: total revenue / order count
 */
const calculateAverageOrderValue = (enrichedOrders) => {
    if (enrichedOrders.length === 0)
        return 0;
    const totalRevenue = (0, exports.calculateTotalRevenue)(enrichedOrders);
    return totalRevenue / enrichedOrders.length;
};
exports.calculateAverageOrderValue = calculateAverageOrderValue;
/**
 * Get products used in orders
 * Deduplicate: return unique products from enriched orders
 * Pure function
 */
const getProductsInOrders = (enrichedOrders) => {
    const productIds = new Set();
    const products = [];
    for (const enriched of enrichedOrders) {
        if (!productIds.has(enriched.product.id)) {
            productIds.add(enriched.product.id);
            products.push(enriched.product);
        }
    }
    return products;
};
exports.getProductsInOrders = getProductsInOrders;
//# sourceMappingURL=analyticsLogic.js.map