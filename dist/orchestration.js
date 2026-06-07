"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateSalesReportComposed = exports.generateSalesReport = void 0;
const utils_1 = require("./utils");
const data_1 = require("./data");
const orderLogic_1 = require("./logic/orderLogic");
const analyticsLogic_1 = require("./logic/analyticsLogic");
/**
 * Main Pipeline: Generate Sales Report
 * Pure function that orchestrates all data transformations
 *
 * Flow:
 * 1. Load all data (products, orders)
 * 2. Enrich orders with products
 * 3. Validate orders
 * 4. Calculate metrics
 * 5. Return SalesReport
 */
const generateSalesReport = () => {
    // Step 1: Load immutable data
    const products = (0, data_1.getAllProducts)();
    const orders = (0, data_1.getAllOrders)();
    // Step 2: Enrich each order with product data and validate
    // Using map + filter pattern: transform each order, keep only valid ones
    const enrichedOrders = [];
    const enrichmentErrors = [];
    for (const order of orders) {
        // Validate order
        const validationResult = (0, orderLogic_1.validateOrderQuantity)(order);
        if (validationResult.isErr()) {
            enrichmentErrors.push(validationResult.error);
            continue;
        }
        // Enrich with product
        const enrichResult = (0, orderLogic_1.enrichOrderWithProduct)(data_1.getProductById)(order);
        if (enrichResult.isOk()) {
            enrichedOrders.push(enrichResult.value);
        }
        else {
            enrichmentErrors.push(enrichResult.error);
        }
    }
    // If any critical errors, return early
    if (enrichmentErrors.length > 0 && enrichedOrders.length === 0) {
        return (0, utils_1.err)({ type: 'CALCULATION_ERROR', reason: 'No valid orders to process' });
    }
    // Step 3: Calculate all metrics
    const totalRevenue = (0, analyticsLogic_1.calculateTotalRevenue)(enrichedOrders);
    const totalOrdersCount = (0, orderLogic_1.countTotalOrders)(orders);
    const averageOrderValue = (0, analyticsLogic_1.calculateAverageOrderValue)(enrichedOrders);
    // Step 4: Find best seller (wrapped in Result)
    const bestSellerResult = (0, analyticsLogic_1.findBestSellingProduct)(enrichedOrders);
    const bestSeller = bestSellerResult.isOk() ? bestSellerResult.value : null;
    // Step 5: Get premium products (products > $500)
    const premiumProducts = (0, analyticsLogic_1.filterPremiumProducts)(500)(products);
    // Step 6: Compose final report
    const report = {
        totalRevenue,
        totalOrders: totalOrdersCount,
        averageOrderValue,
        bestSellerProduct: bestSeller,
        premiumProducts,
    };
    return (0, utils_1.ok)(report);
};
exports.generateSalesReport = generateSalesReport;
/**
 * Alternative pipeline using explicit function composition
 * Shows how to build pipelines with pure functions
 */
const generateSalesReportComposed = () => {
    // Load data
    const products = (0, data_1.getAllProducts)();
    const orders = (0, data_1.getAllOrders)();
    // Pure composition: each step is a function that transforms data
    const enrichOrder = (0, orderLogic_1.enrichOrderWithProduct)(data_1.getProductById);
    const validateOrder = orderLogic_1.validateOrderQuantity;
    // Transform orders: validate → enrich
    const validAndEnrichedOrders = orders
        .map(validateOrder)
        .filter((r) => r.isOk())
        .map((r) => r.value)
        .map(enrichOrder)
        .filter((r) => r.isOk())
        .map((r) => r.value);
    // Calculate report
    const report = {
        totalRevenue: (0, analyticsLogic_1.calculateTotalRevenue)(validAndEnrichedOrders),
        totalOrders: (0, orderLogic_1.countTotalOrders)(orders),
        averageOrderValue: (0, analyticsLogic_1.calculateAverageOrderValue)(validAndEnrichedOrders),
        bestSellerProduct: (0, analyticsLogic_1.findBestSellingProduct)(validAndEnrichedOrders).fold(() => null, (product) => product),
        premiumProducts: (0, analyticsLogic_1.filterPremiumProducts)(500)(products),
    };
    return (0, utils_1.ok)(report);
};
exports.generateSalesReportComposed = generateSalesReportComposed;
//# sourceMappingURL=orchestration.js.map