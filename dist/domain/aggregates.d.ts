/**
 * Domain: Aggregates
 *
 * In DDD, aggregates are clusters of entities/value objects.
 * In FP, we represent aggregates as immutable types with pure functions.
 * No OOP classes - just data + functions.
 */
import type { Product, Order } from './types';
import type { Money, Quantity, LineTotal } from './valueObjects';
import { Result } from '../utils';
/**
 * Order Aggregate (FP style)
 * Root entity: OrderAggregate
 * Contains: Order (entity), associated LineItems (value objects)
 */
export type LineItem = Readonly<{
    orderId: number;
    productId: number;
    quantity: Quantity;
    unitPrice: Money;
    lineTotal: LineTotal;
}>;
export type OrderAggregate = Readonly<{
    id: number;
    order: Order;
    lineItems: readonly LineItem[];
    status: 'pending' | 'processing' | 'completed' | 'cancelled';
    createdAt: Date;
    updatedAt: Date;
}>;
/**
 * Create order aggregate
 */
export declare const createOrderAggregate: (order: Order, product: Product) => Result<OrderAggregate, string>;
/**
 * Calculate aggregate total
 */
export declare const calculateAggregateTotal: (agg: OrderAggregate) => Money;
/**
 * Update order status (immutable)
 */
export declare const updateOrderStatus: (status: "pending" | "processing" | "completed" | "cancelled") => (agg: OrderAggregate) => OrderAggregate;
/**
 * Product Aggregate (FP style)
 * Root entity: ProductAggregate
 */
export type ProductAggregate = Readonly<{
    id: number;
    product: Product;
    totalSoldQuantity: number;
    totalRevenue: Money;
    isPremium: boolean;
}>;
/**
 * Create product aggregate
 */
export declare const createProductAggregate: (product: Product) => ProductAggregate;
/**
 * Update product sales (immutable)
 */
export declare const updateProductSales: (quantity: number, revenue: Money) => (agg: ProductAggregate) => ProductAggregate;
/**
 * Customer Aggregate (FP style)
 * Root entity: CustomerAggregate
 */
export type CustomerAggregate = Readonly<{
    id: number;
    email: string;
    totalOrderCount: number;
    totalSpent: Money;
    isPremiumCustomer: boolean;
    orderIds: readonly number[];
}>;
/**
 * Create customer aggregate
 */
export declare const createCustomerAggregate: (id: number, email: string) => CustomerAggregate;
/**
 * Add order to customer (immutable)
 */
export declare const addOrderToCustomer: (orderId: number, amount: Money) => (agg: CustomerAggregate) => CustomerAggregate;
/**
 * Inventory Aggregate (FP style)
 * Root entity: InventoryAggregate
 */
export type InventoryEntry = Readonly<{
    productId: number;
    quantity: number;
    lastUpdated: Date;
}>;
export type InventoryAggregate = Readonly<{
    id: number;
    entries: readonly InventoryEntry[];
}>;
/**
 * Create inventory aggregate
 */
export declare const createInventoryAggregate: () => InventoryAggregate;
/**
 * Update inventory (immutable)
 */
export declare const updateInventory: (productId: number, quantityChange: number) => (agg: InventoryAggregate) => InventoryAggregate;
//# sourceMappingURL=aggregates.d.ts.map