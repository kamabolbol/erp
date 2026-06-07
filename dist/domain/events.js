"use strict";
/**
 * Domain: Events
 *
 * Pure immutable events representing domain occurrences.
 * Events are the source of truth for what happened in the system.
 * FP approach: events as immutable data structures, handlers as pure functions.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.eventBus = exports.createEventBus = exports.createPremiumProductIdentifiedEvent = exports.createRevenueCalculatedEvent = exports.createOrderCompletedEvent = exports.createOrderCreatedEvent = void 0;
const createOrderCreatedEvent = (orderId, productId, quantity) => ({
    type: 'ORDER_CREATED',
    aggregateId: orderId,
    orderId,
    productId,
    quantity,
    timestamp: new Date(),
});
exports.createOrderCreatedEvent = createOrderCreatedEvent;
const createOrderCompletedEvent = (orderId, totalAmount) => ({
    type: 'ORDER_COMPLETED',
    aggregateId: orderId,
    orderId,
    totalAmount,
    timestamp: new Date(),
});
exports.createOrderCompletedEvent = createOrderCompletedEvent;
const createRevenueCalculatedEvent = (totalRevenue, orderCount) => ({
    type: 'REVENUE_CALCULATED',
    aggregateId: 0, // Global event, no specific aggregate
    totalRevenue,
    orderCount,
    timestamp: new Date(),
});
exports.createRevenueCalculatedEvent = createRevenueCalculatedEvent;
const createPremiumProductIdentifiedEvent = (productId, productName, price) => ({
    type: 'PREMIUM_PRODUCT_IDENTIFIED',
    aggregateId: productId,
    productId,
    productName,
    price,
    timestamp: new Date(),
});
exports.createPremiumProductIdentifiedEvent = createPremiumProductIdentifiedEvent;
/**
 * Create empty event bus
 */
const createEventBus = () => ({
    events: [],
    addEvent: (event) => ({
        ...(0, exports.createEventBus)(),
        events: [...(0, exports.createEventBus)().events, event],
    }),
    getEvents: function () {
        return this.events;
    },
    clear: function () {
        return (0, exports.createEventBus)();
    },
});
exports.createEventBus = createEventBus;
/**
 * Pure functional event bus - immutable operations
 */
exports.eventBus = {
    /**
     * Add event to bus
     */
    publish: (event) => (bus) => ({
        ...bus,
        events: [...bus.events, event],
    }),
    /**
     * Get all events
     */
    getEvents: (bus) => bus.events,
    /**
     * Clear all events
     */
    clear: (bus) => ({
        ...bus,
        events: [],
    }),
    /**
     * Filter events by type
     */
    filterByType: (type) => (bus) => bus.events.filter((e) => e.type === type),
};
//# sourceMappingURL=events.js.map