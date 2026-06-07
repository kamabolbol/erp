/**
 * Application: Service
 * 
 * Application service orchestrates use cases and dependency injection.
 * Pure function that wires everything together.
 */

import type { Product, Order, SalesReport } from '../domain';
import type { EventBus } from '../domain/events';
import { Result } from '../utils';
import {
  generateSalesReportUseCase,
  createOrderAndCalculateRevenueUseCase,
  findBestSellingProductUseCase,
} from './useCases';
import { createQueryDispatcher } from './queries';
import { createCommandDispatcher } from './commands';
import type { Command } from './commands';
import type { Query } from './queries';

/**
 * Application Service Dependencies
 * Pure dependency injection container
 */
export type AppServiceDeps = Readonly<{
  getAllProducts: () => readonly Product[];
  getAllOrders: () => readonly Order[];
  getProductById: (id: number) => Product | null;
  generateReport: () => Result<SalesReport, string>;
}>;

/**
 * Application Service
 * Main orchestrator for all use cases
 */
export type ApplicationService = {
  /**
   * Execute a query (read operation)
   */
  executeQuery: (query: Query) => Result<unknown, string>;

  /**
   * Execute a command (write operation)
   */
  executeCommand: (command: Command) => Result<unknown, string>;

  /**
   * Generate sales report use case
   */
  generateSalesReport: () => Result<
    {
      report: SalesReport;
      events: EventBus;
    },
    string
  >;

  /**
   * Create order and recalculate revenue use case
   */
  createOrderAndCalculateRevenue: (
    order: Order
  ) => Result<
    {
      orderId: number;
      newTotalRevenue: number;
      events: EventBus;
    },
    string
  >;

  /**
   * Find best selling product use case
   */
  findBestSellingProduct: () => Result<
    {
      product: Product | null;
      events: EventBus;
    },
    string
  >;
};

/**
 * Create application service with dependency injection
 * Pure function that wires all dependencies
 */
export const createApplicationService = (deps: AppServiceDeps): ApplicationService => {
  const queryDispatcher = createQueryDispatcher(deps);
  const commandDispatcher = createCommandDispatcher(deps);

  return {
    // Query dispatcher
    executeQuery: (query) => queryDispatcher(query),

    // Command dispatcher
    executeCommand: (command) => commandDispatcher(command),

    // Use case: Generate sales report
    generateSalesReport: () =>
      generateSalesReportUseCase({
        getAllProducts: deps.getAllProducts,
        getAllOrders: deps.getAllOrders,
        getProductById: deps.getProductById,
      }),

    // Use case: Create order
    createOrderAndCalculateRevenue: (order) =>
      createOrderAndCalculateRevenueUseCase(
        {
          getAllOrders: deps.getAllOrders,
          getProductById: deps.getProductById,
        },
        order
      ),

    // Use case: Find best seller
    findBestSellingProduct: () =>
      findBestSellingProductUseCase({
        getAllOrders: deps.getAllOrders,
        getProductById: deps.getProductById,
      }),
  };
};
