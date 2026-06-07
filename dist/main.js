"use strict";
/**
 * Main Entry Point: DDD + FP ERP System
 *
 * Architecture:
 * - Domain Layer: Pure types, value objects, aggregates, events
 * - Data Layer: Pure data providers
 * - Logic Layer: Pure business logic functions
 * - Application Layer: Use cases, commands, queries
 * - FP Utilities: Monads, composition, pipelines
 */
Object.defineProperty(exports, "__esModule", { value: true });
const application_1 = require("./application");
const products_1 = require("./data/products");
const orders_1 = require("./data/orders");
const useCases_1 = require("./application/useCases");
const main = () => {
    console.log('🚀 === DDD + FP ERP SYSTEM ===\n');
    // Create dependencies for application service
    const appServiceDeps = {
        getAllProducts: products_1.getAllProducts,
        getAllOrders: orders_1.getAllOrders,
        getProductById: products_1.getProductById,
        generateReport: () => (0, useCases_1.generateSalesReportUseCase)({
            getAllProducts: products_1.getAllProducts,
            getAllOrders: orders_1.getAllOrders,
            getProductById: products_1.getProductById,
        }).map((result) => result.report),
    };
    // Create application service
    const appService = (0, application_1.createApplicationService)(appServiceDeps);
    // Execute use case: Generate sales report
    const reportResult = appService.generateSalesReport();
    // Handle result with fold (pure error handling)
    reportResult.fold((error) => {
        console.error('❌ Error generating report:', error);
        process.exit(1);
    }, (data) => {
        const report = data.report;
        const events = data.events;
        // Display report
        console.log('📊 Sales Report:\n');
        console.log(`  Total Revenue: $${report.totalRevenue.toLocaleString()}`);
        console.log(`  Total Orders: ${report.totalOrders}`);
        console.log(`  Average Order Value: $${report.averageOrderValue.toFixed(2)}`);
        if (report.bestSellerProduct) {
            console.log(`\n🏆 Best Seller Product:`);
            console.log(`  - Name: ${report.bestSellerProduct.name}`);
            console.log(`  - Price: $${report.bestSellerProduct.price}`);
        }
        console.log(`\n💎 Premium Products (>$500):`);
        if (report.premiumProducts.length > 0) {
            report.premiumProducts.forEach((p) => {
                console.log(`  - ${p.name}: $${p.price}`);
            });
        }
        else {
            console.log('  (None)');
        }
        // Display emitted events
        console.log(`\n📋 Domain Events Emitted:`);
        events.events.forEach((event, idx) => {
            console.log(`  ${idx + 1}. ${event.type} @ ${event.timestamp.toISOString()}`);
        });
        console.log('\n✅ Report generated successfully using DDD + FP patterns!');
    });
};
main();
//# sourceMappingURL=main.js.map