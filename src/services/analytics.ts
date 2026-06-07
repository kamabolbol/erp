import type { Product, Order } from "../models/index";

export const calculateRevenue = (
    orders: Order[],
    products: Product[]
): number =>
    orders.reduce((total, order) => {
        const product = products.find(
            p => p.id === order.productId
        );

        return total + (product?.price || 0) * order.quantity;
    }, 0);

export const premiumProducts = (products: Product[]) =>
    products.filter(p => p.price > 500);

export const productNames = (products: Product[]) =>
    products.map(p => p.name);

export const bestSeller = (
    orders: Order[],
    products: Product[]
) => {
    const maxOrder = orders.reduce(
        (max, current) =>
            current.quantity > max.quantity ? current : max,
        orders[0]
    );

    return products.find(p => p.id === maxOrder.productId);
};