/**
 * Orchestration: Main Analytics Pipeline
 * Pure FP composition: combines data providers and logic into pipelines
 * All transformations are pure and immutable
 */
import type { SalesReport, DomainError } from './domain';
import { Result } from './utils';
/**
 * Main Pipeline: Generate Sales Report
 * Pure function that orchestrates all data transformations
 *
 * Flow:
 * 1. Load all data (products, orders)
 * 2. Enrich orders with products
 * 3. Validate orders
 * 4. Calculate metrics
 * 5. Return SalesReport
 */
export declare const generateSalesReport: () => Result<SalesReport, DomainError>;
/**
 * Alternative pipeline using explicit function composition
 * Shows how to build pipelines with pure functions
 */
export declare const generateSalesReportComposed: () => Result<SalesReport, DomainError>;
//# sourceMappingURL=orchestration.d.ts.map