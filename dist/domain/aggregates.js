"use strict";
/**
 * Domain: Aggregates
 *
 * In DDD, aggregates are clusters of entities/value objects.
 * In FP, we represent aggregates as immutable types with pure functions.
 * No OOP classes - just data + functions.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateInventory = exports.createInventoryAggregate = exports.addOrderToCustomer = exports.createCustomerAggregate = exports.updateProductSales = exports.createProductAggregate = exports.updateOrderStatus = exports.calculateAggregateTotal = exports.createOrderAggregate = void 0;
const utils_1 = require("../utils");
/**
 * Create order aggregate
 */
const createOrderAggregate = (order, product) => {
    const quantity = { value: order.quantity };
    const unitPrice = { amount: product.price, currency: 'USD' };
    const lineTotal = {
        quantity,
        unitPrice,
        total: { amount: order.quantity * product.price, currency: 'USD' },
    };
    const lineItem = {
        orderId: order.id,
        productId: product.id,
        quantity,
        unitPrice,
        lineTotal,
    };
    return (0, utils_1.ok)({
        id: order.id,
        order,
        lineItems: [lineItem],
        status: 'pending',
        createdAt: new Date(),
        updatedAt: new Date(),
    });
};
exports.createOrderAggregate = createOrderAggregate;
/**
 * Calculate aggregate total
 */
const calculateAggregateTotal = (agg) => {
    const total = agg.lineItems.reduce((sum, item) => sum + item.lineTotal.total.amount, 0);
    return { amount: total, currency: 'USD' };
};
exports.calculateAggregateTotal = calculateAggregateTotal;
/**
 * Update order status (immutable)
 */
const updateOrderStatus = (status) => (agg) => ({
    ...agg,
    status,
    updatedAt: new Date(),
});
exports.updateOrderStatus = updateOrderStatus;
/**
 * Create product aggregate
 */
const createProductAggregate = (product) => ({
    id: product.id,
    product,
    totalSoldQuantity: 0,
    totalRevenue: { amount: 0, currency: 'USD' },
    isPremium: product.price > 500,
});
exports.createProductAggregate = createProductAggregate;
/**
 * Update product sales (immutable)
 */
const updateProductSales = (quantity, revenue) => (agg) => ({
    ...agg,
    totalSoldQuantity: agg.totalSoldQuantity + quantity,
    totalRevenue: {
        ...agg.totalRevenue,
        amount: agg.totalRevenue.amount + revenue.amount,
    },
});
exports.updateProductSales = updateProductSales;
/**
 * Create customer aggregate
 */
const createCustomerAggregate = (id, email) => ({
    id,
    email,
    totalOrderCount: 0,
    totalSpent: { amount: 0, currency: 'USD' },
    isPremiumCustomer: false,
    orderIds: [],
});
exports.createCustomerAggregate = createCustomerAggregate;
/**
 * Add order to customer (immutable)
 */
const addOrderToCustomer = (orderId, amount) => (agg) => ({
    ...agg,
    totalOrderCount: agg.totalOrderCount + 1,
    totalSpent: {
        ...agg.totalSpent,
        amount: agg.totalSpent.amount + amount.amount,
    },
    isPremiumCustomer: agg.totalSpent.amount + amount.amount > 1000,
    orderIds: [...agg.orderIds, orderId],
});
exports.addOrderToCustomer = addOrderToCustomer;
/**
 * Create inventory aggregate
 */
const createInventoryAggregate = () => ({
    id: 1,
    entries: [],
});
exports.createInventoryAggregate = createInventoryAggregate;
/**
 * Update inventory (immutable)
 */
const updateInventory = (productId, quantityChange) => (agg) => {
    const existing = agg.entries.find((e) => e.productId === productId);
    const newEntries = existing
        ? agg.entries.map((e) => e.productId === productId
            ? { ...e, quantity: e.quantity + quantityChange, lastUpdated: new Date() }
            : e)
        : [...agg.entries, { productId, quantity: quantityChange, lastUpdated: new Date() }];
    return {
        ...agg,
        entries: newEntries,
    };
};
exports.updateInventory = updateInventory;
//# sourceMappingURL=aggregates.js.map