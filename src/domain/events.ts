/**
 * Domain: Events
 * 
 * Pure immutable events representing domain occurrences.
 * Events are the source of truth for what happened in the system.
 * FP approach: events as immutable data structures, handlers as pure functions.
 */

import type { Product, Order } from './types';
import type { Money, Quantity } from './valueObjects';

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

export const createOrderCreatedEvent = (orderId: number, productId: number, quantity: number): OrderCreatedEvent => ({
  type: 'ORDER_CREATED',
  aggregateId: orderId,
  orderId,
  productId,
  quantity,
  timestamp: new Date(),
});

/**
 * OrderCompleted - Event fired when order is completed
 */
export type OrderCompletedEvent = DomainEvent & Readonly<{
  type: 'ORDER_COMPLETED';
  orderId: number;
  totalAmount: number;
}>;

export const createOrderCompletedEvent = (orderId: number, totalAmount: number): OrderCompletedEvent => ({
  type: 'ORDER_COMPLETED',
  aggregateId: orderId,
  orderId,
  totalAmount,
  timestamp: new Date(),
});

/**
 * RevenueCalculated - Event fired when revenue is calculated
 */
export type RevenueCalculatedEvent = DomainEvent & Readonly<{
  type: 'REVENUE_CALCULATED';
  totalRevenue: number;
  orderCount: number;
}>;

export const createRevenueCalculatedEvent = (totalRevenue: number, orderCount: number): RevenueCalculatedEvent => ({
  type: 'REVENUE_CALCULATED',
  aggregateId: 0, // Global event, no specific aggregate
  totalRevenue,
  orderCount,
  timestamp: new Date(),
});

/**
 * PremiumProductIdentified - Event fired when premium product is found
 */
export type PremiumProductIdentifiedEvent = DomainEvent & Readonly<{
  type: 'PREMIUM_PRODUCT_IDENTIFIED';
  productId: number;
  productName: string;
  price: number;
}>;

export const createPremiumProductIdentifiedEvent = (
  productId: number,
  productName: string,
  price: number
): PremiumProductIdentifiedEvent => ({
  type: 'PREMIUM_PRODUCT_IDENTIFIED',
  aggregateId: productId,
  productId,
  productName,
  price,
  timestamp: new Date(),
});

/**
 * Union type of all possible events
 */
export type AllDomainEvents =
  | OrderCreatedEvent
  | OrderCompletedEvent
  | RevenueCalculatedEvent
  | PremiumProductIdentifiedEvent;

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
export const createEventBus = (): EventBus => ({
  events: [],
  addEvent: (event) => ({
    ...createEventBus(),
    events: [...createEventBus().events, event],
  }),
  getEvents: function () {
    return this.events;
  },
  clear: function () {
    return createEventBus();
  },
});

/**
 * Pure functional event bus - immutable operations
 */
export const eventBus = {
  /**
   * Add event to bus
   */
  publish: (event: AllDomainEvents) => (bus: EventBus): EventBus => ({
    ...bus,
    events: [...bus.events, event],
  }),

  /**
   * Get all events
   */
  getEvents: (bus: EventBus): readonly AllDomainEvents[] => bus.events,

  /**
   * Clear all events
   */
  clear: (bus: EventBus): EventBus => ({
    ...bus,
    events: [],
  }),

  /**
   * Filter events by type
   */
  filterByType: <T extends AllDomainEvents['type']>(type: T) => (bus: EventBus): AllDomainEvents[] =>
    bus.events.filter((e) => e.type === type),
};
