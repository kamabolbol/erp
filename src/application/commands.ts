/**
 * Application: Commands
 * 
 * Commands represent requests to change state (write operations).
 * Pure data structures + pure handler functions.
 * No side effects in handlers.
 */

import type { Order, Product } from '../domain';
import type { EventBus } from '../domain/events';
import { Result, ok, err } from '../utils';

/**
 * Base Command type
 */
export interface Command {
  readonly type: string;
  readonly timestamp: Date;
}

/**
 * CreateOrder Command
 * Request to create a new order
 */
export type CreateOrderCommand = Command & Readonly<{
  type: 'CREATE_ORDER';
  order: Order;
  productId: number;
}>;

export const createOrderCommand = (order: Order, productId: number): CreateOrderCommand => ({
  type: 'CREATE_ORDER',
  order,
  productId,
  timestamp: new Date(),
});

/**
 * CreateOrderCommandHandler
 * Pure function that handles the command
 * Input: command + dependencies
 * Output: Result<OrderAggregate, Error> + emitted events
 */
export type CreateOrderHandler = (
  command: CreateOrderCommand,
  deps: { getProduct: (id: number) => Product | null; eventBus: EventBus }
) => Result<{ orderId: number; events: EventBus }, string>;

export const handleCreateOrder: CreateOrderHandler = (command, deps) => {
  // Validate product exists
  const product = deps.getProduct(command.productId);
  if (!product) {
    return err(`Product ${command.productId} not found`);
  }

  // Validate order quantity
  if (command.order.quantity <= 0) {
    return err('Order quantity must be positive');
  }

  // Pure: create events without side effects
  const { createOrderCreatedEvent } = require('../domain/events');
  const event = createOrderCreatedEvent(command.order.id, command.productId, command.order.quantity);

  // Add event to bus
  const updatedBus = {
    ...deps.eventBus,
    events: [...deps.eventBus.events, event],
  };

  return ok({
    orderId: command.order.id,
    events: updatedBus,
  });
};

/**
 * CompleteOrder Command
 */
export type CompleteOrderCommand = Command & Readonly<{
  type: 'COMPLETE_ORDER';
  orderId: number;
  totalAmount: number;
}>;

export const completeOrderCommand = (orderId: number, totalAmount: number): CompleteOrderCommand => ({
  type: 'COMPLETE_ORDER',
  orderId,
  totalAmount,
  timestamp: new Date(),
});

/**
 * CompleteOrderCommandHandler
 */
export type CompleteOrderHandler = (
  command: CompleteOrderCommand,
  deps: { eventBus: EventBus }
) => Result<{ events: EventBus }, string>;

export const handleCompleteOrder: CompleteOrderHandler = (command, deps) => {
  const { createOrderCompletedEvent } = require('../domain/events');
  const event = createOrderCompletedEvent(command.orderId, command.totalAmount);

  const updatedBus = {
    ...deps.eventBus,
    events: [...deps.eventBus.events, event],
  };

  return ok({ events: updatedBus });
};

/**
 * Command Dispatcher - routes commands to appropriate handlers
 * Pure function: command + handler registry → result
 */
export type CommandDispatcher = (command: Command) => Result<unknown, string>;

export const createCommandDispatcher = (
  dependencies: any
): CommandDispatcher => (command: Command) => {
  switch (command.type) {
    case 'CREATE_ORDER': {
      return handleCreateOrder(command as CreateOrderCommand, dependencies);
    }
    case 'COMPLETE_ORDER': {
      return handleCompleteOrder(command as CompleteOrderCommand, dependencies);
    }
    default:
      return err(`Unknown command: ${command.type}`);
  }
};
