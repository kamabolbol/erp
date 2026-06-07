"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllOrders = void 0;
/**
 * Returns all orders as immutable data
 * Pure function: always returns same result, no side effects
 */
const getAllOrders = () => [
    { id: 1, productId: 1, quantity: 2 },
    { id: 2, productId: 2, quantity: 10 },
    { id: 3, productId: 3, quantity: 5 },
];
exports.getAllOrders = getAllOrders;
//# sourceMappingURL=orders.js.map