"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bestSeller = exports.productNames = exports.premiumProducts = exports.calculateRevenue = void 0;
const calculateRevenue = (orders, products) => orders.reduce((total, order) => {
    const product = products.find(p => p.id === order.productId);
    return total + (product?.price || 0) * order.quantity;
}, 0);
exports.calculateRevenue = calculateRevenue;
const premiumProducts = (products) => products.filter(p => p.price > 500);
exports.premiumProducts = premiumProducts;
const productNames = (products) => products.map(p => p.name);
exports.productNames = productNames;
const bestSeller = (orders, products) => {
    const maxOrder = orders.reduce((max, current) => current.quantity > max.quantity ? current : max, orders[0]);
    return products.find(p => p.id === maxOrder.productId);
};
exports.bestSeller = bestSeller;
//# sourceMappingURL=analytics.js.map