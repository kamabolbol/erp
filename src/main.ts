import { products, orders } from "./data/sales";
import {
    calculateRevenue,
    premiumProducts,
    productNames,
    bestSeller
} from "./services/analytics";

console.log("=== ERP SYSTEM ===");

console.log("Revenue:", calculateRevenue(orders, products));
console.log("Premium Products:", premiumProducts(products));
console.log("Product Names:", productNames(products));
console.log("Best Seller:", bestSeller(orders, products));