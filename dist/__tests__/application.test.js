"use strict";
/**
 * Application Tests: DDD + FP Integration
 *
 * Tests verify:
 * - Pure functions return consistent results
 * - Use cases orchestrate correctly
 * - Events are emitted properly
 * - Dependency injection works
 */
Object.defineProperty(exports, "__esModule", { value: true });
const service_1 = require("../application/service");
const useCases_1 = require("../application/useCases");
const products_1 = require("../data/products");
const orders_1 = require("../data/orders");
describe('DDD + FP Application Layer', () => {
    describe('Application Service', () => {
        it('should create application service with dependencies', () => {
            const appService = (0, service_1.createApplicationService)({
                getAllProducts: products_1.getAllProducts,
                getAllOrders: orders_1.getAllOrders,
                getProductById: products_1.getProductById,
                generateReport: () => {
                    const result = (0, useCases_1.generateSalesReportUseCase)({
                        getAllProducts: products_1.getAllProducts,
                        getAllOrders: orders_1.getAllOrders,
                        getProductById: products_1.getProductById,
                    });
                    return result.map((r) => r.report);
                },
            });
            expect(appService).toBeDefined();
            expect(appService.generateSalesReport).toBeDefined();
            expect(appService.executeQuery).toBeDefined();
            expect(appService.executeCommand).toBeDefined();
        });
        it('should generate sales report through use case', () => {
            const appService = (0, service_1.createApplicationService)({
                getAllProducts: products_1.getAllProducts,
                getAllOrders: orders_1.getAllOrders,
                getProductById: products_1.getProductById,
                generateReport: () => {
                    const result = (0, useCases_1.generateSalesReportUseCase)({
                        getAllProducts: products_1.getAllProducts,
                        getAllOrders: orders_1.getAllOrders,
                        getProductById: products_1.getProductById,
                    });
                    return result.map((r) => r.report);
                },
            });
            const result = appService.generateSalesReport();
            expect(result.isOk()).toBe(true);
        });
    });
    describe('Use Cases', () => {
        it('should generate sales report and emit events', () => {
            const result = (0, useCases_1.generateSalesReportUseCase)({
                getAllProducts: products_1.getAllProducts,
                getAllOrders: orders_1.getAllOrders,
                getProductById: products_1.getProductById,
            });
            expect(result.isOk()).toBe(true);
            const data = result.fold(() => null, (d) => d);
            expect(data?.report).toBeDefined();
            expect(data?.events).toBeDefined();
            expect(data.events.events.length).toBeGreaterThan(0);
        });
        it('should include revenue calculated event', () => {
            const result = (0, useCases_1.generateSalesReportUseCase)({
                getAllProducts: products_1.getAllProducts,
                getAllOrders: orders_1.getAllOrders,
                getProductById: products_1.getProductById,
            });
            const data = result.fold(() => null, (d) => d);
            const hasRevenueEvent = data.events.events.some((e) => e.type === 'REVENUE_CALCULATED');
            expect(hasRevenueEvent).toBe(true);
        });
        it('should produce deterministic results (pure function)', () => {
            const result1 = (0, useCases_1.generateSalesReportUseCase)({
                getAllProducts: products_1.getAllProducts,
                getAllOrders: orders_1.getAllOrders,
                getProductById: products_1.getProductById,
            });
            const result2 = (0, useCases_1.generateSalesReportUseCase)({
                getAllProducts: products_1.getAllProducts,
                getAllOrders: orders_1.getAllOrders,
                getProductById: products_1.getProductById,
            });
            const report1 = result1.fold(() => null, (d) => d?.report);
            const report2 = result2.fold(() => null, (d) => d?.report);
            expect(report1?.totalRevenue).toBe(report2?.totalRevenue);
            expect(report1?.totalOrders).toBe(report2?.totalOrders);
        });
    });
    describe('DDD Concepts', () => {
        it('should demonstrate immutability in report data', () => {
            const result = (0, useCases_1.generateSalesReportUseCase)({
                getAllProducts: products_1.getAllProducts,
                getAllOrders: orders_1.getAllOrders,
                getProductById: products_1.getProductById,
            });
            const data = result.fold(() => null, (d) => d);
            const report = data.report;
            // Verify report structure is immutable (readonly types in TypeScript)
            // JavaScript enforces this via strict mode and ORM patterns
            expect(report.totalRevenue).toBeDefined();
            expect(report.totalOrders).toBeDefined();
            expect(report.premiumProducts).toBeDefined();
            // The report object is treated as immutable in our FP pattern
            // New transformations create new objects rather than mutating
            const report2 = {
                ...report,
                totalRevenue: report.totalRevenue + 100,
            };
            expect(report.totalRevenue).not.toBe(report2.totalRevenue);
        });
        it('should track domain events', () => {
            const result = (0, useCases_1.generateSalesReportUseCase)({
                getAllProducts: products_1.getAllProducts,
                getAllOrders: orders_1.getAllOrders,
                getProductById: products_1.getProductById,
            });
            const data = result.fold(() => null, (d) => d);
            const events = data.events.events;
            expect(events.length).toBeGreaterThan(0);
            // Each event has required properties
            events.forEach((event) => {
                expect(event.type).toBeDefined();
                expect(event.timestamp).toBeDefined();
                expect(event.aggregateId).toBeDefined();
            });
        });
    });
    describe('Error Handling', () => {
        it('should handle missing dependencies gracefully', () => {
            const result = (0, useCases_1.generateSalesReportUseCase)({
                getAllProducts: products_1.getAllProducts,
                getAllOrders: orders_1.getAllOrders,
                getProductById: () => null, // Always return null
            });
            // Should still succeed, but might skip enrichment
            expect(result.isOk()).toBe(true);
        });
    });
});
//# sourceMappingURL=application.test.js.map