import type { Product, Order } from "../models/index";
export declare const calculateRevenue: (orders: Order[], products: Product[]) => number;
export declare const premiumProducts: (products: Product[]) => Product[];
export declare const productNames: (products: Product[]) => string[];
export declare const bestSeller: (orders: Order[], products: Product[]) => Product | undefined;
//# sourceMappingURL=analytics.d.ts.map