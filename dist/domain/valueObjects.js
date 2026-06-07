"use strict";
/**
 * Domain: Value Objects
 *
 * Pure functions that represent value objects.
 * Value objects are immutable objects with no identity.
 * In FP, we use types and pure functions instead of classes.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateLineTotal = exports.createEmail = exports.createOrderId = exports.createProductId = exports.createQuantity = exports.multiplyMoney = exports.addMoney = exports.createMoney = void 0;
const utils_1 = require("../utils");
/**
 * Create Money value object with validation
 */
const createMoney = (amount, currency = 'USD') => amount >= 0
    ? (0, utils_1.ok)({ amount, currency })
    : (0, utils_1.err)('Money amount cannot be negative');
exports.createMoney = createMoney;
/**
 * Add two Money values (same currency)
 */
const addMoney = (m1) => (m2) => m1.currency === m2.currency
    ? (0, utils_1.ok)({ amount: m1.amount + m2.amount, currency: m1.currency })
    : (0, utils_1.err)('Cannot add money with different currencies');
exports.addMoney = addMoney;
/**
 * Multiply Money by quantity
 */
const multiplyMoney = (money) => (quantity) => quantity >= 0
    ? (0, utils_1.ok)({ ...money, amount: money.amount * quantity })
    : (0, utils_1.err)('Quantity cannot be negative');
exports.multiplyMoney = multiplyMoney;
/**
 * Create Quantity value object with validation
 */
const createQuantity = (value) => Number.isInteger(value) && value > 0
    ? (0, utils_1.ok)({ value })
    : (0, utils_1.err)('Quantity must be a positive integer');
exports.createQuantity = createQuantity;
const createProductId = (id) => id > 0 ? (0, utils_1.ok)({ id }) : (0, utils_1.err)('Product ID must be positive');
exports.createProductId = createProductId;
const createOrderId = (id) => id > 0 ? (0, utils_1.ok)({ id }) : (0, utils_1.err)('Order ID must be positive');
exports.createOrderId = createOrderId;
const createEmail = (address) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(address)
        ? (0, utils_1.ok)({ address })
        : (0, utils_1.err)('Invalid email format');
};
exports.createEmail = createEmail;
/**
 * Calculate line total safely
 */
const calculateLineTotal = (quantity) => (unitPrice) => {
    const totalResult = (0, exports.multiplyMoney)(unitPrice)(quantity.value);
    return totalResult.fold((errMsg) => (0, utils_1.err)(errMsg), (total) => (0, utils_1.ok)({ quantity, unitPrice, total }));
};
exports.calculateLineTotal = calculateLineTotal;
//# sourceMappingURL=valueObjects.js.map