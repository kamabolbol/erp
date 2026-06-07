/**
 * Application: Commands
 *
 * Commands represent requests to change state (write operations).
 * Pure data structures + pure handler functions.
 * No side effects in handlers.
 */
import type { Order, Product } from '../domain';
import type { EventBus } from '../domain/events';
import { Result } from '../utils';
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
export declare const createOrderCommand: (order: Order, productId: number) => CreateOrderCommand;
/**
 * CreateOrderCommandHandler
 * Pure function that handles the command
 * Input: command + dependencies
 * Output: Result<OrderAggregate, Error> + emitted events
 */
export type CreateOrderHandler = (command: CreateOrderCommand, deps: {
    getProduct: (id: number) => Product | null;
    eventBus: EventBus;
}) => Result<{
    orderId: number;
    events: EventBus;
}, string>;
export declare const handleCreateOrder: CreateOrderHandler;
/**
 * CompleteOrder Command
 */
export type CompleteOrderCommand = Command & Readonly<{
    type: 'COMPLETE_ORDER';
    orderId: number;
    totalAmount: number;
}>;
export declare const completeOrderCommand: (orderId: number, totalAmount: number) => CompleteOrderCommand;
/**
 * CompleteOrderCommandHandler
 */
export type CompleteOrderHandler = (command: CompleteOrderCommand, deps: {
    eventBus: EventBus;
}) => Result<{
    events: EventBus;
}, string>;
export declare const handleCompleteOrder: CompleteOrderHandler;
/**
 * Command Dispatcher - routes commands to appropriate handlers
 * Pure function: command + handler registry → result
 */
export type CommandDispatcher = (command: Command) => Result<unknown, string>;
export declare const createCommandDispatcher: (dependencies: any) => CommandDispatcher;
//# sourceMappingURL=commands.d.ts.map