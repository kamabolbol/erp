/**
 * Orchestration: Main Analytics Pipeline
 * Pure FP composition: combines data providers and logic into pipelines
 * All transformations are pure and immutable
 */
import type { Order, Product, SalesReport, OrderWithProduct, DomainError } from './domain';
import { Result, ok, err } from './utils';
import { getAllOrders, getAllProducts, getProductById } from './data';
import {
  enrichOrderWithProduct,
  validateOrderQuantity,
  countTotalOrders,
} from './logic/orderLogic';
import {
  calculateTotalRevenue,
  findBestSellingProduct,
  filterPremiumProducts,
  calculateAverageOrderValue,
} from './logic/analyticsLogic';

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
export const generateSalesReport = (): Result<SalesReport, DomainError> => {
  // Step 1: Load immutable data
  const products = getAllProducts();
  const orders = getAllOrders();

  // Step 2: Enrich each order with product data and validate
  // Using map + filter pattern: transform each order, keep only valid ones
  const enrichedOrders: OrderWithProduct[] = [];
  const enrichmentErrors: DomainError[] = [];

  for (const order of orders) {
    // Validate order
    const validationResult = validateOrderQuantity(order);
    if (validationResult.isErr()) {
      enrichmentErrors.push(validationResult.error!);
      continue;
    }

    // Enrich with product
    const enrichResult = enrichOrderWithProduct(getProductById)(order);
    if (enrichResult.isOk()) {
      enrichedOrders.push(enrichResult.value!);
    } else {
      enrichmentErrors.push(enrichResult.error!);
    }
  }

  // If any critical errors, return early
  if (enrichmentErrors.length > 0 && enrichedOrders.length === 0) {
    return err({ type: 'CALCULATION_ERROR', reason: 'No valid orders to process' } as DomainError);
  }

  // Step 3: Calculate all metrics
  const totalRevenue = calculateTotalRevenue(enrichedOrders);
  const totalOrdersCount = countTotalOrders(orders);
  const averageOrderValue = calculateAverageOrderValue(enrichedOrders);
  
  // Step 4: Find best seller (wrapped in Result)
  const bestSellerResult = findBestSellingProduct(enrichedOrders);
  const bestSeller = bestSellerResult.isOk() ? bestSellerResult.value! : null;

  // Step 5: Get premium products (products > $500)
  const premiumProducts = filterPremiumProducts(500)(products);

  // Step 6: Compose final report
  const report: SalesReport = {
    totalRevenue,
    totalOrders: totalOrdersCount,
    averageOrderValue,
    bestSellerProduct: bestSeller,
    premiumProducts,
  };

  return ok(report);
};

/**
 * Alternative pipeline using explicit function composition
 * Shows how to build pipelines with pure functions
 */
export const generateSalesReportComposed = (): Result<SalesReport, DomainError> => {
  // Load data
  const products = getAllProducts();
  const orders = getAllOrders();

  // Pure composition: each step is a function that transforms data
  const enrichOrder = enrichOrderWithProduct(getProductById);
  const validateOrder = validateOrderQuantity;

  // Transform orders: validate → enrich
  const validAndEnrichedOrders = orders
    .map(validateOrder)
    .filter((r) => r.isOk())
    .map((r) => r.value!)
    .map(enrichOrder)
    .filter((r) => r.isOk())
    .map((r) => r.value!);

  // Calculate report
  const report: SalesReport = {
    totalRevenue: calculateTotalRevenue(validAndEnrichedOrders),
    totalOrders: countTotalOrders(orders),
    averageOrderValue: calculateAverageOrderValue(validAndEnrichedOrders),
    bestSellerProduct: findBestSellingProduct(validAndEnrichedOrders).fold(
      () => null,
      (product) => product
    ),
    premiumProducts: filterPremiumProducts(500)(products),
  };

  return ok(report);
};
