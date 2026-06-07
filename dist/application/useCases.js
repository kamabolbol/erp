"use strict";
/**
 * Application: Use Cases
 *
 * Use cases combine commands and queries to implement business workflows.
 * Pure functions that coordinate domain logic and application services.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.findBestSellingProductUseCase = exports.createOrderAndCalculateRevenueUseCase = exports.generateSalesReportUseCase = void 0;
const utils_1 = require("../utils");
const orderLogic_1 = require("../logic/orderLogic");
const analyticsLogic_1 = require("../logic/analyticsLogic");
const events_1 = require("../domain/events");
const generateSalesReportUseCase = (deps) => {
    // Load data
    const products = deps.getAllProducts();
    const orders = deps.getAllOrders();
    // Initialize event bus
    let eventBus = (0, events_1.createEventBus)();
    // Enrich and validate orders
    const enrichedOrders = orders
        .map(orderLogic_1.validateOrderQuantity)
        .filter((r) => r.isOk())
        .map((r) => r.value)
        .map((0, orderLogic_1.enrichOrderWithProduct)(deps.getProductById))
        .filter((r) => r.isOk())
        .map((r) => r.value);
    // Calculate metrics
    const totalRevenue = (0, analyticsLogic_1.calculateTotalRevenue)(enrichedOrders);
    const totalOrdersCount = (0, orderLogic_1.countTotalOrders)(orders);
    const averageOrderValue = (0, analyticsLogic_1.calculateAverageOrderValue)(enrichedOrders);
    // Find best seller
    const bestSellerResult = (0, analyticsLogic_1.findBestSellingProduct)(enrichedOrders);
    const bestSeller = bestSellerResult.fold(() => null, (p) => p);
    // Get premium products
    const premiumProducts = (0, analyticsLogic_1.filterPremiumProducts)(500)(products);
    // Emit events
    eventBus = {
        ...eventBus,
        events: [
            ...eventBus.events,
            (0, events_1.createRevenueCalculatedEvent)(totalRevenue, totalOrdersCount),
        ],
    };
    // Compose report
    const report = {
        totalRevenue,
        totalOrders: totalOrdersCount,
        averageOrderValue,
        bestSellerProduct: bestSeller,
        premiumProducts,
    };
    return (0, utils_1.ok)({ report, events: eventBus });
};
exports.generateSalesReportUseCase = generateSalesReportUseCase;
const createOrderAndCalculateRevenueUseCase = (deps, newOrder) => {
    // Validate new order
    const validationResult = (0, orderLogic_1.validateOrderQuantity)(newOrder);
    if (validationResult.isErr()) {
        return (0, utils_1.err)('Invalid order: Quantity must be positive');
    }
    // Enrich new order with product
    const enrichResult = (0, orderLogic_1.enrichOrderWithProduct)(deps.getProductById)(newOrder);
    if (enrichResult.isErr()) {
        return (0, utils_1.err)('Product not found for order');
    }
    // Get all orders including new one
    const allOrders = [...deps.getAllOrders(), newOrder];
    // Re-enrich all orders
    const enrichedOrders = allOrders
        .map(orderLogic_1.validateOrderQuantity)
        .filter((r) => r.isOk())
        .map((r) => r.value)
        .map((0, orderLogic_1.enrichOrderWithProduct)(deps.getProductById))
        .filter((r) => r.isOk())
        .map((r) => r.value);
    // Calculate new total revenue
    const newTotalRevenue = (0, analyticsLogic_1.calculateTotalRevenue)(enrichedOrders);
    // Create events
    let eventBus = (0, events_1.createEventBus)();
    eventBus = {
        ...eventBus,
        events: [
            ...eventBus.events,
            (0, events_1.createOrderCreatedEvent)(newOrder.id, newOrder.productId, newOrder.quantity),
            (0, events_1.createRevenueCalculatedEvent)(newTotalRevenue, allOrders.length),
        ],
    };
    return (0, utils_1.ok)({
        orderId: newOrder.id,
        newTotalRevenue,
        events: eventBus,
    });
};
exports.createOrderAndCalculateRevenueUseCase = createOrderAndCalculateRevenueUseCase;
const findBestSellingProductUseCase = (deps) => {
    const orders = deps.getAllOrders();
    const enrichedOrders = orders
        .map(orderLogic_1.validateOrderQuantity)
        .filter((r) => r.isOk())
        .map((r) => r.value)
        .map((0, orderLogic_1.enrichOrderWithProduct)(deps.getProductById))
        .filter((r) => r.isOk())
        .map((r) => r.value);
    const bestSellerResult = (0, analyticsLogic_1.findBestSellingProduct)(enrichedOrders);
    let eventBus = (0, events_1.createEventBus)();
    const product = bestSellerResult.fold(() => null, (p) => {
        // Emit event for premium product if applicable
        if (p.price > 500) {
            const { createPremiumProductIdentifiedEvent } = require('../domain/events');
            eventBus = {
                ...eventBus,
                events: [
                    ...eventBus.events,
                    createPremiumProductIdentifiedEvent(p.id, p.name, p.price),
                ],
            };
        }
        return p;
    });
    return (0, utils_1.ok)({ product, events: eventBus });
};
exports.findBestSellingProductUseCase = findBestSellingProductUseCase;
//# sourceMappingURL=useCases.js.map