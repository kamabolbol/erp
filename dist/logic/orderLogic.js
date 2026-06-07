"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sumAllQuantities = exports.countTotalOrders = exports.getOrdersForProduct = exports.calculateLineTotal = exports.enrichOrderWithProduct = exports.validateOrderQuantity = exports.filterOrdersByProductId = void 0;
const utils_1 = require("../utils");
/**
 * Filter orders by product ID
 * Pure function
 */
const filterOrdersByProductId = (productId) => (orders) => orders.filter((o) => o.productId === productId);
exports.filterOrdersByProductId = filterOrdersByProductId;
/**
 * Validate order quantity
 * Returns Result: Ok if valid, Err if invalid
 * Pure FP error handling
 */
const validateOrderQuantity = (order) => order.quantity > 0
    ? (0, utils_1.ok)(order)
    : (0, utils_1.err)({ type: 'INVALID_ORDER', reason: 'Quantity must be positive' });
exports.validateOrderQuantity = validateOrderQuantity;
/**
 * Enrich an order with its product data
 * Returns Result: Ok with enriched order, or Err if product not found
 * Pure function that combines order + product lookup
 */
const enrichOrderWithProduct = (getProductFn) => (order) => {
    const product = getProductFn(order.productId);
    return product
        ? (0, utils_1.ok)({ order, product })
        : (0, utils_1.err)({ type: 'PRODUCT_NOT_FOUND', productId: order.productId });
};
exports.enrichOrderWithProduct = enrichOrderWithProduct;
/**
 * Calculate line total: quantity * price
 * Pure function - works with enriched order
 */
const calculateLineTotal = (enriched) => enriched.order.quantity * enriched.product.price;
exports.calculateLineTotal = calculateLineTotal;
/**
 * Filter orders for a specific product
 */
const getOrdersForProduct = (productId) => (orders) => {
    const filtered = orders.filter((o) => o.productId === productId);
    return filtered.length > 0 ? (0, utils_1.some)(filtered) : (0, utils_1.none)();
};
exports.getOrdersForProduct = getOrdersForProduct;
/**
 * Count total orders
 * FP reduce pattern
 */
const countTotalOrders = (orders) => orders.reduce((count) => count + 1, 0);
exports.countTotalOrders = countTotalOrders;
/**
 * Sum all quantities
 * FP reduce pattern
 */
const sumAllQuantities = (orders) => orders.reduce((total, o) => total + o.quantity, 0);
exports.sumAllQuantities = sumAllQuantities;
//# sourceMappingURL=orderLogic.js.map