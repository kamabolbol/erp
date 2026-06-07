"use strict";
/**
 * Application: Commands
 *
 * Commands represent requests to change state (write operations).
 * Pure data structures + pure handler functions.
 * No side effects in handlers.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.createCommandDispatcher = exports.handleCompleteOrder = exports.completeOrderCommand = exports.handleCreateOrder = exports.createOrderCommand = void 0;
const utils_1 = require("../utils");
const createOrderCommand = (order, productId) => ({
    type: 'CREATE_ORDER',
    order,
    productId,
    timestamp: new Date(),
});
exports.createOrderCommand = createOrderCommand;
const handleCreateOrder = (command, deps) => {
    // Validate product exists
    const product = deps.getProduct(command.productId);
    if (!product) {
        return (0, utils_1.err)(`Product ${command.productId} not found`);
    }
    // Validate order quantity
    if (command.order.quantity <= 0) {
        return (0, utils_1.err)('Order quantity must be positive');
    }
    // Pure: create events without side effects
    const { createOrderCreatedEvent } = require('../domain/events');
    const event = createOrderCreatedEvent(command.order.id, command.productId, command.order.quantity);
    // Add event to bus
    const updatedBus = {
        ...deps.eventBus,
        events: [...deps.eventBus.events, event],
    };
    return (0, utils_1.ok)({
        orderId: command.order.id,
        events: updatedBus,
    });
};
exports.handleCreateOrder = handleCreateOrder;
const completeOrderCommand = (orderId, totalAmount) => ({
    type: 'COMPLETE_ORDER',
    orderId,
    totalAmount,
    timestamp: new Date(),
});
exports.completeOrderCommand = completeOrderCommand;
const handleCompleteOrder = (command, deps) => {
    const { createOrderCompletedEvent } = require('../domain/events');
    const event = createOrderCompletedEvent(command.orderId, command.totalAmount);
    const updatedBus = {
        ...deps.eventBus,
        events: [...deps.eventBus.events, event],
    };
    return (0, utils_1.ok)({ events: updatedBus });
};
exports.handleCompleteOrder = handleCompleteOrder;
const createCommandDispatcher = (dependencies) => (command) => {
    switch (command.type) {
        case 'CREATE_ORDER': {
            return (0, exports.handleCreateOrder)(command, dependencies);
        }
        case 'COMPLETE_ORDER': {
            return (0, exports.handleCompleteOrder)(command, dependencies);
        }
        default:
            return (0, utils_1.err)(`Unknown command: ${command.type}`);
    }
};
exports.createCommandDispatcher = createCommandDispatcher;
//# sourceMappingURL=commands.js.map