/**
 * Application: Use Cases
 * 
 * Use cases combine commands and queries to implement business workflows.
 * Pure functions that coordinate domain logic and application services.
 */

import type { SalesReport, Order, Product } from '../domain';
import type { EventBus } from '../domain/events';
import { Result, ok, err } from '../utils';
import {
  enrichOrderWithProduct,
  validateOrderQuantity,
  countTotalOrders,
} from '../logic/orderLogic';
import {
  calculateTotalRevenue,
  findBestSellingProduct,
  filterPremiumProducts,
  calculateAverageOrderValue,
} from '../logic/analyticsLogic';
import { createOrderCreatedEvent, createRevenueCalculatedEvent, createEventBus } from '../domain/events';

/**
 * Use Case: GenerateSalesReport
 * Pure function that orchestrates entire sales report generation
 * 
 * Input: dependencies (data providers)
 * Output: Result<SalesReport, string> + events
 */
export type GenerateSalesReportUseCase = (
  deps: {
    getAllProducts: () => readonly Product[];
    getAllOrders: () => readonly Order[];
    getProductById: (id: number) => Product | null;
  }
) => Result<
  {
    report: SalesReport;
    events: EventBus;
  },
  string
>;

export const generateSalesReportUseCase: GenerateSalesReportUseCase = (deps) => {
  // Load data
  const products = deps.getAllProducts();
  const orders = deps.getAllOrders();

  // Initialize event bus
  let eventBus = createEventBus();

  // Enrich and validate orders
  const enrichedOrders = orders
    .map(validateOrderQuantity)
    .filter((r) => r.isOk())
    .map((r) => r.value!)
    .map(enrichOrderWithProduct(deps.getProductById))
    .filter((r) => r.isOk())
    .map((r) => r.value!);

  // Calculate metrics
  const totalRevenue = calculateTotalRevenue(enrichedOrders);
  const totalOrdersCount = countTotalOrders(orders);
  const averageOrderValue = calculateAverageOrderValue(enrichedOrders);

  // Find best seller
  const bestSellerResult = findBestSellingProduct(enrichedOrders);
  const bestSeller = bestSellerResult.fold(
    () => null,
    (p) => p
  );

  // Get premium products
  const premiumProducts = filterPremiumProducts(500)(products);

  // Emit events
  eventBus = {
    ...eventBus,
    events: [
      ...eventBus.events,
      createRevenueCalculatedEvent(totalRevenue, totalOrdersCount),
    ],
  };

  // Compose report
  const report: SalesReport = {
    totalRevenue,
    totalOrders: totalOrdersCount,
    averageOrderValue,
    bestSellerProduct: bestSeller,
    premiumProducts,
  };

  return ok({ report, events: eventBus });
};

/**
 * Use Case: CreateOrderAndCalculateRevenue
 * Combines creating an order and updating total revenue
 */
export type CreateOrderAndCalculateRevenueUseCase = (
  deps: {
    getAllOrders: () => readonly Order[];
    getProductById: (id: number) => Product | null;
  },
  newOrder: Order
) => Result<
  {
    orderId: number;
    newTotalRevenue: number;
    events: EventBus;
  },
  string
>;

export const createOrderAndCalculateRevenueUseCase: CreateOrderAndCalculateRevenueUseCase = (deps, newOrder) => {
  // Validate new order
  const validationResult = validateOrderQuantity(newOrder);
  if (validationResult.isErr()) {
    return err('Invalid order: Quantity must be positive');
  }

  // Enrich new order with product
  const enrichResult = enrichOrderWithProduct(deps.getProductById)(newOrder);
  if (enrichResult.isErr()) {
    return err('Product not found for order');
  }

  // Get all orders including new one
  const allOrders = [...deps.getAllOrders(), newOrder];

  // Re-enrich all orders
  const enrichedOrders = allOrders
    .map(validateOrderQuantity)
    .filter((r) => r.isOk())
    .map((r) => r.value!)
    .map(enrichOrderWithProduct(deps.getProductById))
    .filter((r) => r.isOk())
    .map((r) => r.value!);

  // Calculate new total revenue
  const newTotalRevenue = calculateTotalRevenue(enrichedOrders);

  // Create events
  let eventBus = createEventBus();
  eventBus = {
    ...eventBus,
    events: [
      ...eventBus.events,
      createOrderCreatedEvent(newOrder.id, newOrder.productId, newOrder.quantity),
      createRevenueCalculatedEvent(newTotalRevenue, allOrders.length),
    ],
  };

  return ok({
    orderId: newOrder.id,
    newTotalRevenue,
    events: eventBus,
  });
};

/**
 * Use Case: FindBestSellingProduct
 * Pure function that finds the best selling product
 */
export type FindBestSellingProductUseCase = (
  deps: {
    getAllOrders: () => readonly Order[];
    getProductById: (id: number) => Product | null;
  }
) => Result<
  {
    product: Product | null;
    events: EventBus;
  },
  string
>;

export const findBestSellingProductUseCase: FindBestSellingProductUseCase = (deps) => {
  const orders = deps.getAllOrders();
  const enrichedOrders = orders
    .map(validateOrderQuantity)
    .filter((r) => r.isOk())
    .map((r) => r.value!)
    .map(enrichOrderWithProduct(deps.getProductById))
    .filter((r) => r.isOk())
    .map((r) => r.value!);

  const bestSellerResult = findBestSellingProduct(enrichedOrders);

  let eventBus = createEventBus();

  const product = bestSellerResult.fold(
    () => null,
    (p) => {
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
    }
  );

  return ok({ product, events: eventBus });
};
