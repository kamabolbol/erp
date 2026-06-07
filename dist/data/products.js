"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProductById = exports.getAllProducts = void 0;
/**
 * Returns all products as immutable data
 * Pure function: always returns same result, no side effects
 */
const getAllProducts = () => [
    { id: 1, name: 'Laptop', price: 3000 },
    { id: 2, name: 'Mouse', price: 50 },
    { id: 3, name: 'Keyboard', price: 150 },
];
exports.getAllProducts = getAllProducts;
/**
 * Get product by ID
 * Returns the product or null if not found
 */
const getProductById = (productId) => {
    const products = (0, exports.getAllProducts)();
    return products.find((p) => p.id === productId) ?? null;
};
exports.getProductById = getProductById;
//# sourceMappingURL=products.js.map