"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.countProductsWhere = exports.getProductNames = exports.findMostExpensiveProduct = exports.getProductNameById = exports.filterProductsByPrice = void 0;
const utils_1 = require("../utils");
/**
 * Filter products above a price threshold
 * Pure function: no side effects, input doesn't change
 */
const filterProductsByPrice = (minPrice) => (products) => products.filter((p) => p.price > minPrice);
exports.filterProductsByPrice = filterProductsByPrice;
/**
 * Get product name by ID from a product list
 * Returns Option<string> - None if not found, Some(name) if found
 * Pure FP error handling without try-catch
 */
const getProductNameById = (productId) => (products) => {
    const product = products.find((p) => p.id === productId);
    return (0, utils_1.fromNullable)(product?.name);
};
exports.getProductNameById = getProductNameById;
/**
 * Find the most expensive product
 * Pure function: safe with empty arrays
 */
const findMostExpensiveProduct = (products) => products.length === 0
    ? (0, utils_1.none)()
    : (0, utils_1.some)(products.reduce((max, p) => (p.price > max.price ? p : max)));
exports.findMostExpensiveProduct = findMostExpensiveProduct;
/**
 * Get all product names as a list
 * FP map pattern
 */
const getProductNames = (products) => products.map((p) => p.name);
exports.getProductNames = getProductNames;
/**
 * Count products by a predicate
 * FP reduce pattern
 */
const countProductsWhere = (predicate) => (products) => products.reduce((count, p) => (predicate(p) ? count + 1 : count), 0);
exports.countProductsWhere = countProductsWhere;
//# sourceMappingURL=productLogic.js.map