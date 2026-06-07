"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Main Entry Point: FP ERP System
 * Pure functional architecture with composition, pipelines, and monads
 */
const orchestration_1 = require("./orchestration");
const main = () => {
    console.log('🚀 === FP ERP SYSTEM (Functional Programming) ===\n');
    // Generate sales report using pure FP pipeline
    const reportResult = (0, orchestration_1.generateSalesReport)();
    // Fold over Result: handle both success and error cases
    reportResult.fold((error) => {
        // Error case
        console.error('❌ Error generating report:', error);
        process.exit(1);
    }, (report) => {
        // Success case: display report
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
        console.log('\n✅ Report generated successfully using pure FP patterns!');
    });
};
// Run the application
main();
//# sourceMappingURL=main.js.map