/**
 * Application: Queries
 *
 * Queries represent read-only operations.
 * Pure functions that read data and return results.
 * No side effects, no state changes.
 */
import type { Product, Order, SalesReport } from '../domain';
import { Result } from '../utils';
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
export declare const getProductQuery: (productId: number) => GetProductQuery;
/**
 * GetProductQueryHandler - pure function that reads product
 */
export type GetProductHandler = (query: GetProductQuery, deps: {
    getProduct: (id: number) => Product | null;
}) => Result<Product | null, string>;
export declare const handleGetProduct: GetProductHandler;
/**
 * GetAllProductsQuery
 */
export type GetAllProductsQuery = Query & Readonly<{
    type: 'GET_ALL_PRODUCTS';
}>;
export declare const getAllProductsQuery: () => GetAllProductsQuery;
/**
 * GetAllProductsQueryHandler
 */
export type GetAllProductsHandler = (query: GetAllProductsQuery, deps: {
    getAllProducts: () => readonly Product[];
}) => Result<readonly Product[], string>;
export declare const handleGetAllProducts: GetAllProductsHandler;
/**
 * GetOrdersQuery
 */
export type GetOrdersQuery = Query & Readonly<{
    type: 'GET_ORDERS';
}>;
export declare const getOrdersQuery: () => GetOrdersQuery;
/**
 * GetOrdersQueryHandler
 */
export type GetOrdersHandler = (query: GetOrdersQuery, deps: {
    getAllOrders: () => readonly Order[];
}) => Result<readonly Order[], string>;
export declare const handleGetOrders: GetOrdersHandler;
/**
 * GetSalesReportQuery
 */
export type GetSalesReportQuery = Query & Readonly<{
    type: 'GET_SALES_REPORT';
}>;
export declare const getSalesReportQuery: () => GetSalesReportQuery;
/**
 * GetSalesReportQueryHandler
 */
export type GetSalesReportHandler = (query: GetSalesReportQuery, deps: {
    generateReport: () => Result<SalesReport, string>;
}) => Result<SalesReport, string>;
export declare const handleGetSalesReport: GetSalesReportHandler;
/**
 * Query Dispatcher - routes queries to appropriate handlers
 * Pure function: query + handler registry → result
 */
export type QueryDispatcher = (query: Query) => Result<unknown, string>;
export declare const createQueryDispatcher: (dependencies: any) => QueryDispatcher;
//# sourceMappingURL=queries.d.ts.map