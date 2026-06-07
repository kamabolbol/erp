/**
 * Domain: Aggregates
 * 
 * In DDD, aggregates are clusters of entities/value objects.
 * In FP, we represent aggregates as immutable types with pure functions.
 * No OOP classes - just data + functions.
 */

import type { Product, Order, OrderWithProduct } from './types';
import type { Money, Quantity, LineTotal } from './valueObjects';
import { Result, ok, err } from '../utils';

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
export const createOrderAggregate = (order: Order, product: Product): Result<OrderAggregate, string> => {
  const quantity: Quantity = { value: order.quantity };
  const unitPrice: Money = { amount: product.price, currency: 'USD' };
  const lineTotal: LineTotal = {
    quantity,
    unitPrice,
    total: { amount: order.quantity * product.price, currency: 'USD' },
  };

  const lineItem: LineItem = {
    orderId: order.id,
    productId: product.id,
    quantity,
    unitPrice,
    lineTotal,
  };

  return ok({
    id: order.id,
    order,
    lineItems: [lineItem],
    status: 'pending',
    createdAt: new Date(),
    updatedAt: new Date(),
  });
};

/**
 * Calculate aggregate total
 */
export const calculateAggregateTotal = (agg: OrderAggregate): Money => {
  const total = agg.lineItems.reduce(
    (sum, item) => sum + item.lineTotal.total.amount,
    0
  );
  return { amount: total, currency: 'USD' };
};

/**
 * Update order status (immutable)
 */
export const updateOrderStatus = (status: 'pending' | 'processing' | 'completed' | 'cancelled') =>
  (agg: OrderAggregate): OrderAggregate => ({
    ...agg,
    status,
    updatedAt: new Date(),
  });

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
export const createProductAggregate = (product: Product): ProductAggregate => ({
  id: product.id,
  product,
  totalSoldQuantity: 0,
  totalRevenue: { amount: 0, currency: 'USD' },
  isPremium: product.price > 500,
});

/**
 * Update product sales (immutable)
 */
export const updateProductSales = (quantity: number, revenue: Money) =>
  (agg: ProductAggregate): ProductAggregate => ({
    ...agg,
    totalSoldQuantity: agg.totalSoldQuantity + quantity,
    totalRevenue: {
      ...agg.totalRevenue,
      amount: agg.totalRevenue.amount + revenue.amount,
    },
  });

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
export const createCustomerAggregate = (id: number, email: string): CustomerAggregate => ({
  id,
  email,
  totalOrderCount: 0,
  totalSpent: { amount: 0, currency: 'USD' },
  isPremiumCustomer: false,
  orderIds: [],
});

/**
 * Add order to customer (immutable)
 */
export const addOrderToCustomer = (orderId: number, amount: Money) =>
  (agg: CustomerAggregate): CustomerAggregate => ({
    ...agg,
    totalOrderCount: agg.totalOrderCount + 1,
    totalSpent: {
      ...agg.totalSpent,
      amount: agg.totalSpent.amount + amount.amount,
    },
    isPremiumCustomer: agg.totalSpent.amount + amount.amount > 1000,
    orderIds: [...agg.orderIds, orderId],
  });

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
export const createInventoryAggregate = (): InventoryAggregate => ({
  id: 1,
  entries: [],
});

/**
 * Update inventory (immutable)
 */
export const updateInventory = (productId: number, quantityChange: number) =>
  (agg: InventoryAggregate): InventoryAggregate => {
    const existing = agg.entries.find((e) => e.productId === productId);
    const newEntries = existing
      ? agg.entries.map((e) =>
          e.productId === productId
            ? { ...e, quantity: e.quantity + quantityChange, lastUpdated: new Date() }
            : e
        )
      : [...agg.entries, { productId, quantity: quantityChange, lastUpdated: new Date() }];

    return {
      ...agg,
      entries: newEntries,
    };
  };
