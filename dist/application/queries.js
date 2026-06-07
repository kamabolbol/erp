"use strict";
/**
 * Application: Queries
 *
 * Queries represent read-only operations.
 * Pure functions that read data and return results.
 * No side effects, no state changes.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.createQueryDispatcher = exports.handleGetSalesReport = exports.getSalesReportQuery = exports.handleGetOrders = exports.getOrdersQuery = exports.handleGetAllProducts = exports.getAllProductsQuery = exports.handleGetProduct = exports.getProductQuery = void 0;
const utils_1 = require("../utils");
const getProductQuery = (productId) => ({
    type: 'GET_PRODUCT',
    productId,
});
exports.getProductQuery = getProductQuery;
const handleGetProduct = (query, deps) => {
    const product = deps.getProduct(query.productId);
    return (0, utils_1.ok)(product);
};
exports.handleGetProduct = handleGetProduct;
const getAllProductsQuery = () => ({
    type: 'GET_ALL_PRODUCTS',
});
exports.getAllProductsQuery = getAllProductsQuery;
const handleGetAllProducts = (query, deps) => {
    const products = deps.getAllProducts();
    return (0, utils_1.ok)(products);
};
exports.handleGetAllProducts = handleGetAllProducts;
const getOrdersQuery = () => ({
    type: 'GET_ORDERS',
});
exports.getOrdersQuery = getOrdersQuery;
const handleGetOrders = (query, deps) => {
    const orders = deps.getAllOrders();
    return (0, utils_1.ok)(orders);
};
exports.handleGetOrders = handleGetOrders;
const getSalesReportQuery = () => ({
    type: 'GET_SALES_REPORT',
});
exports.getSalesReportQuery = getSalesReportQuery;
const handleGetSalesReport = (query, deps) => {
    return deps.generateReport();
};
exports.handleGetSalesReport = handleGetSalesReport;
const createQueryDispatcher = (dependencies) => (query) => {
    switch (query.type) {
        case 'GET_PRODUCT': {
            return (0, exports.handleGetProduct)(query, dependencies);
        }
        case 'GET_ALL_PRODUCTS': {
            return (0, exports.handleGetAllProducts)(query, dependencies);
        }
        case 'GET_ORDERS': {
            return (0, exports.handleGetOrders)(query, dependencies);
        }
        case 'GET_SALES_REPORT': {
            return (0, exports.handleGetSalesReport)(query, dependencies);
        }
        default:
            return (0, utils_1.err)(`Unknown query: ${query.type}`);
    }
};
exports.createQueryDispatcher = createQueryDispatcher;
//# sourceMappingURL=queries.js.map