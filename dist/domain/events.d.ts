/**
 * Domain: Events
 *
 * Pure immutable events representing domain occurrences.
 * Events are the source of truth for what happened in the system.
 * FP approach: events as immutable data structures, handlers as pure functions.
 */
/**
 * Base event type - all events extend this
 */
export type DomainEvent = Readonly<{
    type: string;
    timestamp: Date;
    aggregateId: number;
}>;
/**
 * OrderCreated - Event fired when order is created
 */
export type OrderCreatedEvent = DomainEvent & Readonly<{
    type: 'ORDER_CREATED';
    orderId: number;
    productId: number;
    quantity: number;
}>;
export declare const createOrderCreatedEvent: (orderId: number, productId: number, quantity: number) => OrderCreatedEvent;
/**
 * OrderCompleted - Event fired when order is completed
 */
export type OrderCompletedEvent = DomainEvent & Readonly<{
    type: 'ORDER_COMPLETED';
    orderId: number;
    totalAmount: number;
}>;
export declare const createOrderCompletedEvent: (orderId: number, totalAmount: number) => OrderCompletedEvent;
/**
 * RevenueCalculated - Event fired when revenue is calculated
 */
export type RevenueCalculatedEvent = DomainEvent & Readonly<{
    type: 'REVENUE_CALCULATED';
    totalRevenue: number;
    orderCount: number;
}>;
export declare const createRevenueCalculatedEvent: (totalRevenue: number, orderCount: number) => RevenueCalculatedEvent;
/**
 * PremiumProductIdentified - Event fired when premium product is found
 */
export type PremiumProductIdentifiedEvent = DomainEvent & Readonly<{
    type: 'PREMIUM_PRODUCT_IDENTIFIED';
    productId: number;
    productName: string;
    price: number;
}>;
export declare const createPremiumProductIdentifiedEvent: (productId: number, productName: string, price: number) => PremiumProductIdentifiedEvent;
/**
 * Union type of all possible events
 */
export type AllDomainEvents = OrderCreatedEvent | OrderCompletedEvent | RevenueCalculatedEvent | PremiumProductIdentifiedEvent;
/**
 * Event bus type - collects events for publishing
 */
export type EventBus = Readonly<{
    events: readonly AllDomainEvents[];
    addEvent: (event: AllDomainEvents) => EventBus;
    getEvents: () => readonly AllDomainEvents[];
    clear: () => EventBus;
}>;
/**
 * Create empty event bus
 */
export declare const createEventBus: () => EventBus;
/**
 * Pure functional event bus - immutable operations
 */
export declare const eventBus: {
    /**
     * Add event to bus
     */
    publish: (event: AllDomainEvents) => (bus: EventBus) => EventBus;
    /**
     * Get all events
     */
    getEvents: (bus: EventBus) => readonly AllDomainEvents[];
    /**
     * Clear all events
     */
    clear: (bus: EventBus) => EventBus;
    /**
     * Filter events by type
     */
    filterByType: <T extends AllDomainEvents["type"]>(type: T) => (bus: EventBus) => AllDomainEvents[];
};
//# sourceMappingURL=events.d.ts.map