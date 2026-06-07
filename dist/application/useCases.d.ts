/**
 * Application: Use Cases
 *
 * Use cases combine commands and queries to implement business workflows.
 * Pure functions that coordinate domain logic and application services.
 */
import type { SalesReport, Order, Product } from '../domain';
import type { EventBus } from '../domain/events';
import { Result } from '../utils';
/**
 * Use Case: GenerateSalesReport
 * Pure function that orchestrates entire sales report generation
 *
 * Input: dependencies (data providers)
 * Output: Result<SalesReport, string> + events
 */
export type GenerateSalesReportUseCase = (deps: {
    getAllProducts: () => readonly Product[];
    getAllOrders: () => readonly Order[];
    getProductById: (id: number) => Product | null;
}) => Result<{
    report: SalesReport;
    events: EventBus;
}, string>;
export declare const generateSalesReportUseCase: GenerateSalesReportUseCase;
/**
 * Use Case: CreateOrderAndCalculateRevenue
 * Combines creating an order and updating total revenue
 */
export type CreateOrderAndCalculateRevenueUseCase = (deps: {
    getAllOrders: () => readonly Order[];
    getProductById: (id: number) => Product | null;
}, newOrder: Order) => Result<{
    orderId: number;
    newTotalRevenue: number;
    events: EventBus;
}, string>;
export declare const createOrderAndCalculateRevenueUseCase: CreateOrderAndCalculateRevenueUseCase;
/**
 * Use Case: FindBestSellingProduct
 * Pure function that finds the best selling product
 */
export type FindBestSellingProductUseCase = (deps: {
    getAllOrders: () => readonly Order[];
    getProductById: (id: number) => Product | null;
}) => Result<{
    product: Product | null;
    events: EventBus;
}, string>;
export declare const findBestSellingProductUseCase: FindBestSellingProductUseCase;
//# sourceMappingURL=useCases.d.ts.map