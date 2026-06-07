import type { Product, Order } from "../models/index";

export const products: Product[] = [
    { id: 1, name: "Laptop", price: 3000 },
    { id: 2, name: "Mouse", price: 50 },
    { id: 3, name: "Keyboard", price: 150 }
];

export const orders: Order[] = [
    { id: 1, productId: 1, quantity: 2 },
    { id: 2, productId: 2, quantity: 10 },
    { id: 3, productId: 3, quantity: 5 }
];