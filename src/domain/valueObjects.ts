/**
 * Domain: Value Objects
 * 
 * Pure functions that represent value objects.
 * Value objects are immutable objects with no identity.
 * In FP, we use types and pure functions instead of classes.
 */

import type { Product, Order } from './types';
import { Result, ok, err } from '../utils';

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
export const createMoney = (amount: number, currency: 'USD' | 'EUR' | 'GBP' = 'USD'): Result<Money, string> =>
  amount >= 0
    ? ok({ amount, currency })
    : err('Money amount cannot be negative');

/**
 * Add two Money values (same currency)
 */
export const addMoney = (m1: Money) => (m2: Money): Result<Money, string> =>
  m1.currency === m2.currency
    ? ok({ amount: m1.amount + m2.amount, currency: m1.currency })
    : err('Cannot add money with different currencies');

/**
 * Multiply Money by quantity
 */
export const multiplyMoney = (money: Money) => (quantity: number): Result<Money, string> =>
  quantity >= 0
    ? ok({ ...money, amount: money.amount * quantity })
    : err('Quantity cannot be negative');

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
export const createQuantity = (value: number): Result<Quantity, string> =>
  Number.isInteger(value) && value > 0
    ? ok({ value })
    : err('Quantity must be a positive integer');

/**
 * ProductId - Value Object for product identity
 * Prevents mixing up product IDs with other numbers
 */
export type ProductId = Readonly<{
  id: number;
}>;

export const createProductId = (id: number): Result<ProductId, string> =>
  id > 0 ? ok({ id }) : err('Product ID must be positive');

/**
 * OrderId - Value Object for order identity
 */
export type OrderId = Readonly<{
  id: number;
}>;

export const createOrderId = (id: number): Result<OrderId, string> =>
  id > 0 ? ok({ id }) : err('Order ID must be positive');

/**
 * Email - Value Object for email addresses
 */
export type Email = Readonly<{
  address: string;
}>;

export const createEmail = (address: string): Result<Email, string> => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(address)
    ? ok({ address })
    : err('Invalid email format');
};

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
export const calculateLineTotal = (quantity: Quantity) => (unitPrice: Price): Result<LineTotal, string> => {
  const totalResult = multiplyMoney(unitPrice)(quantity.value);
  return totalResult.fold(
    (errMsg) => err(errMsg),
    (total) => ok({ quantity, unitPrice, total })
  );
};
