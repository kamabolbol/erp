"use strict";
/**
 * Integration Tests: Full FP Pipeline
 *
 * Tests the entire orchestration from data loading to report generation
 * Demonstrates end-to-end functional composition
 */
Object.defineProperty(exports, "__esModule", { value: true });
const orchestration_1 = require("../orchestration");
describe('Sales Report Pipeline', () => {
    describe('generateSalesReport', () => {
        it('should generate complete sales report', () => {
            const result = (0, orchestration_1.generateSalesReport)();
            expect(result.isOk()).toBe(true);
            expect(result.isErr()).toBe(false);
        });
        it('should produce valid report structure', () => {
            const result = (0, orchestration_1.generateSalesReport)();
            const report = result.fold(() => null, (r) => r);
            expect(report).not.toBeNull();
            expect(report?.totalRevenue).toBeGreaterThan(0);
            expect(report?.totalOrders).toBeGreaterThan(0);
            expect(report?.averageOrderValue).toBeGreaterThan(0);
        });
        it('should calculate correct total revenue', () => {
            const result = (0, orchestration_1.generateSalesReport)();
            const report = result.fold(() => null, (r) => r);
            // Expected: 2*3000 + 10*50 + 5*150 = 6000 + 500 + 750 = 7250
            expect(report.totalRevenue).toBe(7250);
        });
        it('should identify best seller correctly', () => {
            const result = (0, orchestration_1.generateSalesReport)();
            const report = result.fold(() => null, (r) => r);
            expect(report.bestSellerProduct).not.toBeNull();
            // Mouse has 10 units, highest quantity
            expect(report.bestSellerProduct?.name).toBe('Mouse');
        });
        it('should filter premium products correctly', () => {
            const result = (0, orchestration_1.generateSalesReport)();
            const report = result.fold(() => null, (r) => r);
            expect(report.premiumProducts).toHaveLength(1);
            expect(report.premiumProducts[0].name).toBe('Laptop');
        });
        it('should calculate average order value', () => {
            const result = (0, orchestration_1.generateSalesReport)();
            const report = result.fold(() => null, (r) => r);
            // 7250 / 3 orders = 2416.666...
            expect(report.averageOrderValue).toBeCloseTo(7250 / 3);
        });
        it('should process multiple times consistently (purity)', () => {
            const result1 = (0, orchestration_1.generateSalesReport)();
            const result2 = (0, orchestration_1.generateSalesReport)();
            const result3 = (0, orchestration_1.generateSalesReport)();
            const report1 = result1.fold(() => null, (r) => r);
            const report2 = result2.fold(() => null, (r) => r);
            const report3 = result3.fold(() => null, (r) => r);
            // All three calls should produce identical results (pure function)
            expect(report1.totalRevenue).toBe(report2.totalRevenue);
            expect(report2.totalRevenue).toBe(report3.totalRevenue);
            expect(report1.bestSellerProduct?.id).toBe(report3.bestSellerProduct?.id);
        });
    });
    describe('FP Properties', () => {
        it('should demonstrate referential transparency', () => {
            // Same function call always produces same result
            const result1 = (0, orchestration_1.generateSalesReport)().fold(() => 0, (r) => r.totalRevenue);
            const result2 = (0, orchestration_1.generateSalesReport)().fold(() => 0, (r) => r.totalRevenue);
            expect(result1).toBe(result2);
        });
        it('should handle errors gracefully with Result monad', () => {
            const result = (0, orchestration_1.generateSalesReport)();
            // Can be safely pattern matched without try-catch
            const revenue = result.fold((error) => {
                console.error('Calculation failed:', error);
                return 0;
            }, (report) => report.totalRevenue);
            expect(typeof revenue).toBe('number');
            expect(revenue).toBeGreaterThanOrEqual(0);
        });
    });
});
//# sourceMappingURL=integration.test.js.map