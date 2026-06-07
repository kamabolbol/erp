/**
 * Application: Queries
 * 
 * Queries represent read-only operations.
 * Pure functions that read data and return results.
 * No side effects, no state changes.
 */

import type { Product, Order, SalesReport } from '../domain';
import { Result, ok, err } from '../utils';

/**
 * Base Query type
 */
export interface Query {
  readonly type: string;
}

/**
 * GetProductQuery - fetch product by ID
 */
export type GetProductQuery = Query & Readonly<{
  type: 'GET_PRODUCT';
  productId: number;
}>;

export const getProductQuery = (productId: number): GetProductQuery => ({
  type: 'GET_PRODUCT',
  productId,
});

/**
 * GetProductQueryHandler - pure function that reads product
 */
export type GetProductHandler = (
  query: GetProductQuery,
  deps: { getProduct: (id: number) => Product | null }
) => Result<Product | null, string>;

export const handleGetProduct: GetProductHandler = (query, deps) => {
  const product = deps.getProduct(query.productId);
  return ok(product);
};

/**
 * GetAllProductsQuery
 */
export type GetAllProductsQuery = Query & Readonly<{
  type: 'GET_ALL_PRODUCTS';
}>;

export const getAllProductsQuery = (): GetAllProductsQuery => ({
  type: 'GET_ALL_PRODUCTS',
});

/**
 * GetAllProductsQueryHandler
 */
export type GetAllProductsHandler = (
  query: GetAllProductsQuery,
  deps: { getAllProducts: () => readonly Product[] }
) => Result<readonly Product[], string>;

export const handleGetAllProducts: GetAllProductsHandler = (query, deps) => {
  const products = deps.getAllProducts();
  return ok(products);
};

/**
 * GetOrdersQuery
 */
export type GetOrdersQuery = Query & Readonly<{
  type: 'GET_ORDERS';
}>;

export const getOrdersQuery = (): GetOrdersQuery => ({
  type: 'GET_ORDERS',
});

/**
 * GetOrdersQueryHandler
 */
export type GetOrdersHandler = (
  query: GetOrdersQuery,
  deps: { getAllOrders: () => readonly Order[] }
) => Result<readonly Order[], string>;

export const handleGetOrders: GetOrdersHandler = (query, deps) => {
  const orders = deps.getAllOrders();
  return ok(orders);
};

/**
 * GetSalesReportQuery
 */
export type GetSalesReportQuery = Query & Readonly<{
  type: 'GET_SALES_REPORT';
}>;

export const getSalesReportQuery = (): GetSalesReportQuery => ({
  type: 'GET_SALES_REPORT',
});

/**
 * GetSalesReportQueryHandler
 */
export type GetSalesReportHandler = (
  query: GetSalesReportQuery,
  deps: { generateReport: () => Result<SalesReport, string> }
) => Result<SalesReport, string>;

export const handleGetSalesReport: GetSalesReportHandler = (query, deps) => {
  return deps.generateReport();
};

/**
 * Query Dispatcher - routes queries to appropriate handlers
 * Pure function: query + handler registry → result
 */
export type QueryDispatcher = (query: Query) => Result<unknown, string>;

export const createQueryDispatcher = (
  dependencies: any
): QueryDispatcher => (query: Query) => {
  switch (query.type) {
    case 'GET_PRODUCT': {
      return handleGetProduct(query as GetProductQuery, dependencies);
    }
    case 'GET_ALL_PRODUCTS': {
      return handleGetAllProducts(query as GetAllProductsQuery, dependencies);
    }
    case 'GET_ORDERS': {
      return handleGetOrders(query as GetOrdersQuery, dependencies);
    }
    case 'GET_SALES_REPORT': {
      return handleGetSalesReport(query as GetSalesReportQuery, dependencies);
    }
    default:
      return err(`Unknown query: ${query.type}`);
  }
};
