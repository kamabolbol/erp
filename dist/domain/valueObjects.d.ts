/**
 * Domain: Value Objects
 *
 * Pure functions that represent value objects.
 * Value objects are immutable objects with no identity.
 * In FP, we use types and pure functions instead of classes.
 */
import { Result } from '../utils';
/**
 * Money - Value Object for currency amounts
 * Immutable representation of monetary value
 */
export type Money = Readonly<{
    amount: number;
    currency: 'USD' | 'EUR' | 'GBP';
}>;
/**
 * Create Money value object with validation
 */
export declare const createMoney: (amount: number, currency?: "USD" | "EUR" | "GBP") => Result<Money, string>;
/**
 * Add two Money values (same currency)
 */
export declare const addMoney: (m1: Money) => (m2: Money) => Result<Money, string>;
/**
 * Multiply Money by quantity
 */
export declare const multiplyMoney: (money: Money) => (quantity: number) => Result<Money, string>;
/**
 * Quantity - Value Object for order quantities
 * Represents a positive integer quantity
 */
export type Quantity = Readonly<{
    value: number;
}>;
/**
 * Create Quantity value object with validation
 */
export declare const createQuantity: (value: number) => Result<Quantity, string>;
/**
 * ProductId - Value Object for product identity
 * Prevents mixing up product IDs with other numbers
 */
export type ProductId = Readonly<{
    id: number;
}>;
export declare const createProductId: (id: number) => Result<ProductId, string>;
/**
 * OrderId - Value Object for order identity
 */
export type OrderId = Readonly<{
    id: number;
}>;
export declare const createOrderId: (id: number) => Result<OrderId, string>;
/**
 * Email - Value Object for email addresses
 */
export type Email = Readonly<{
    address: string;
}>;
export declare const createEmail: (address: string) => Result<Email, string>;
/**
 * Price - Value Object combining Money and currency
 * Represents the price of a product
 */
export type Price = Money;
/**
 * LineTotal - Value Object for calculated line items
 * Immutable result of quantity * unit price
 */
export type LineTotal = Readonly<{
    quantity: Quantity;
    unitPrice: Price;
    total: Money;
}>;
/**
 * Calculate line total safely
 */
export declare const calculateLineTotal: (quantity: Quantity) => (unitPrice: Price) => Result<LineTotal, string>;
//# sourceMappingURL=valueObjects.d.ts.map