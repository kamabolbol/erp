"use strict";
/**
 * Application: Service
 *
 * Application service orchestrates use cases and dependency injection.
 * Pure function that wires everything together.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.createApplicationService = void 0;
const useCases_1 = require("./useCases");
const queries_1 = require("./queries");
const commands_1 = require("./commands");
/**
 * Create application service with dependency injection
 * Pure function that wires all dependencies
 */
const createApplicationService = (deps) => {
    const queryDispatcher = (0, queries_1.createQueryDispatcher)(deps);
    const commandDispatcher = (0, commands_1.createCommandDispatcher)(deps);
    return {
        // Query dispatcher
        executeQuery: (query) => queryDispatcher(query),
        // Command dispatcher
        executeCommand: (command) => commandDispatcher(command),
        // Use case: Generate sales report
        generateSalesReport: () => (0, useCases_1.generateSalesReportUseCase)({
            getAllProducts: deps.getAllProducts,
            getAllOrders: deps.getAllOrders,
            getProductById: deps.getProductById,
        }),
        // Use case: Create order
        createOrderAndCalculateRevenue: (order) => (0, useCases_1.createOrderAndCalculateRevenueUseCase)({
            getAllOrders: deps.getAllOrders,
            getProductById: deps.getProductById,
        }, order),
        // Use case: Find best seller
        findBestSellingProduct: () => (0, useCases_1.findBestSellingProductUseCase)({
            getAllOrders: deps.getAllOrders,
            getProductById: deps.getProductById,
        }),
    };
};
exports.createApplicationService = createApplicationService;
//# sourceMappingURL=service.js.map