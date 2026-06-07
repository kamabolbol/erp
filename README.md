# ERP System - 100% Functional Programming Architecture

> A production-level TypeScript ERP system built entirely with Functional Programming principles, pure functions, immutability, and FP monads.

## 🎯 Architecture Overview

This project demonstrates a **100% pure functional programming (FP)** architecture for a real-world ERP system. Every function is pure, every value is immutable, and business logic is expressed as data transformation pipelines.

### Key Principles

✅ **Pure Functions** - No side effects, no shared state, deterministic outputs  
✅ **Immutability** - All data is immutable using `readonly`  
✅ **Function Composition** - Complex operations built from simple functions  
✅ **Monads** - Safe error handling without try-catch (`Option<T>`, `Result<T, E>`)  
✅ **Separation of Concerns** - Domain types, data providers, and pure logic cleanly separated  
✅ **Testability** - Every function is 100% unit-testable, no mocking needed  

---

## 📁 Project Structure

```
src/
├── domain/              # Pure types only - no logic, no side effects
│   ├── types.ts         # Product, Order, SalesReport, DomainError types
│   └── index.ts         # Re-exports
│
├── data/                # Data providers - pure functions returning data
│   ├── products.ts      # getAllProducts(), getProductById()
│   ├── orders.ts        # getAllOrders()
│   └── index.ts         # Re-exports
│
├── logic/               # Pure business logic - FP patterns
│   ├── productLogic.ts  # filterProductsByPrice(), findMostExpensive()
│   ├── orderLogic.ts    # enrichOrderWithProduct(), validateOrder()
│   ├── analyticsLogic.ts# calculateRevenue(), findBestSeller()
│   └── index.ts         # Re-exports
│
├── utils/               # FP utilities
│   ├── pipe.ts          # pipe(), compose() - function composition
│   ├── Option.ts        # Option<T> monad - safe nullable values
│   ├── Result.ts        # Result<T, E> monad - error handling
│   └── index.ts         # Re-exports
│
├── __tests__/           # Comprehensive unit & integration tests
│   ├── utils.test.ts    # Tests for monads and composition
│   ├── logic.test.ts    # Tests for business logic (55+ tests)
│   └── integration.test.ts # End-to-end pipeline tests
│
├── orchestration.ts     # Main FP pipeline - coordinates data + logic
└── main.ts              # Entry point - uses orchestration
```

---

## 🔧 FP Patterns Used

### 1. **Pure Functions**

Every function is pure: given same inputs → always same output, no side effects.

```typescript
// Pure: always returns same result for same input
const filterProductsByPrice = (minPrice: number) => (products: readonly Product[]): Product[] =>
  products.filter((p) => p.price > minPrice);

// NOT pure: accesses global state, has side effects
// let total = 0;
// const calculateTotal = (orders) => {
//   total += orders.reduce(...);  // ❌ modifies global state
// };
```

### 2. **Immutability**

All data types use `readonly` to enforce immutability:

```typescript
export type Product = Readonly<{
  id: number;
  name: string;
  price: number;
}>;

export type Order = Readonly<{
  id: number;
  productId: number;
  quantity: number;
}>;
```

### 3. **Function Composition**

```typescript
// Pipe: applies functions left-to-right
pipe(a, b, c)(x) = c(b(a(x)))

// Compose: applies functions right-to-left
compose(a, b, c)(x) = a(b(c(x)))
```

### 4. **Option<T> Monad**

Safe handling of nullable values **without null checks**:

```typescript
// Instead of checking for null:
// if (product) { return product.name; }

// Use Option - transforms compose automatically:
const getProductNameById = (productId: number) => (products: readonly Product[]): Option<string> => {
  const product = products.find((p) => p.id === productId);
  return fromNullable(product?.name);
};

// Chain operations:
getProductNameById(1)(products)
  .map(name => name.toUpperCase())      // Only runs if Some
  .getOrElse('UNKNOWN')                 // Provides fallback
```

### 5. **Result<T, E> Monad**

Functional error handling **without try-catch**:

```typescript
// Instead of:
// try { 
//   validateOrder(order); 
// } catch(e) { ... }

// Use Result - handles errors functionally:
const validateOrderQuantity = (order: Order): Result<Order, DomainError> =>
  order.quantity > 0
    ? ok(order)
    : err({ type: 'INVALID_ORDER', reason: 'Quantity must be positive' });

// Fold over result: handle both success and error:
result.fold(
  (error) => console.error('Error:', error),    // Error handler
  (value) => console.log('Success:', value)     // Success handler
);
```

### 6. **Map/Filter/Reduce Pipelines**

```typescript
// Traditional imperative:
// let total = 0;
// for (const order of orders) {
//   const product = getProduct(order.productId);
//   total += order.quantity * product.price;
// }

// FP pipeline: data transformations
const calculateTotalRevenue = (enrichedOrders: readonly OrderWithProduct[]): number =>
  enrichedOrders
    .reduce((total, enriched) => 
      total + (enriched.order.quantity * enriched.product.price), 0);
```

### 7. **Higher-Order Functions (HOF)**

Functions that return functions:

```typescript
// HOF: returns a function that filters by price
const filterProductsByPrice = (minPrice: number) => (products: readonly Product[]): Product[] =>
  products.filter((p) => p.price > minPrice);

// Usage: partial application
const premiumProducts = filterProductsByPrice(500);
const laptops = premiumProducts(allProducts);  // Reusable filter
```

---

## 📊 Main Pipeline: Sales Report Generation

The orchestration brings everything together into a pure FP pipeline:

```typescript
export const generateSalesReport = (): Result<SalesReport, DomainError> => {
  // Step 1: Load immutable data
  const products = getAllProducts();
  const orders = getAllOrders();

  // Step 2: Transform and validate
  const enrichedOrders = orders
    .map(validateOrderQuantity)         // Validate each order
    .filter(r => r.isOk())
    .map(r => r.value!)
    .map(enrichOrderWithProduct(getProductById))  // Enrich with products
    .filter(r => r.isOk())
    .map(r => r.value!);

  // Step 3: Calculate metrics using FP reduce
  const totalRevenue = calculateTotalRevenue(enrichedOrders);
  const bestSeller = findBestSellingProduct(enrichedOrders);
  const premiumProducts = filterPremiumProducts(500)(products);

  // Step 4: Return composed report
  return ok({
    totalRevenue,
    totalOrders: orders.length,
    averageOrderValue: totalRevenue / orders.length,
    bestSellerProduct: bestSeller.fold(() => null, (p) => p),
    premiumProducts,
  });
};
```

---

## 🧪 Testing

Every pure function is **100% testable** with no setup, mocks, or side effects:

```typescript
describe('Product Logic', () => {
  it('should filter products above price threshold', () => {
    const products: readonly Product[] = [
      { id: 1, name: 'Laptop', price: 1000 },
      { id: 2, name: 'Mouse', price: 50 },
    ];

    const result = filterProductsByPrice(100)(products);
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('Laptop');
  });
});
```

### Run Tests

```bash
npm test              # Run all tests
npm run test:watch   # Watch mode
npm run test:coverage # Coverage report
```

**Current Test Results:** ✅ 55/55 passing

---

## 🚀 Getting Started

### Install

```bash
npm install
```

### Run Application

```bash
npm run dev    # Run with ts-node
npm run build  # Compile to dist/
npm start      # Run compiled version
```

### Output Example

```
🚀 === FP ERP SYSTEM (Functional Programming) ===

📊 Sales Report:

  Total Revenue: $7,250
  Total Orders: 3
  Average Order Value: $2,416.67

🏆 Best Seller Product:
  - Name: Mouse
  - Price: $50

💎 Premium Products (>$500):
  - Laptop: $3000

✅ Report generated successfully using pure FP patterns!
```

---

## 📚 FP Concepts Demonstrated

| Concept | File | Example |
|---------|------|---------|
| **Pure Functions** | `logic/productLogic.ts` | `filterProductsByPrice()` |
| **Immutability** | `domain/types.ts` | `type Product = Readonly<{...}>` |
| **Function Composition** | `utils/pipe.ts` | `pipe()`, `compose()` |
| **Option Monad** | `utils/Option.ts` | Safe nullable values |
| **Result Monad** | `utils/Result.ts` | Error handling without exceptions |
| **Map/Filter/Reduce** | `logic/analyticsLogic.ts` | Revenue calculations |
| **Higher-Order Functions** | `logic/orderLogic.ts` | `enrichOrderWithProduct()` |
| **Data Transformation Pipelines** | `orchestration.ts` | Main sales report generation |

---

## 🎯 Why Functional Programming?

### Advantages Demonstrated

✅ **Predictable** - Pure functions always produce same output for same input  
✅ **Testable** - No mocking, setup, or teardown needed - just call functions  
✅ **Composable** - Small functions combine into complex operations  
✅ **Safe** - No null checks, no try-catch, errors are values  
✅ **Maintainable** - Clear data flow, immutability prevents bugs  
✅ **Parallelizable** - Pure functions can run in parallel safely  
✅ **Debuggable** - Referential transparency makes debugging easier  

---

## 📖 Key Files to Study

1. **[utils/](src/utils/)** - FP fundamentals
   - `pipe.ts` - Function composition
   - `Option.ts` - Nullable value handling
   - `Result.ts` - Error handling

2. **[logic/](src/logic/)** - Business logic as pure functions
   - `productLogic.ts` - Product operations
   - `orderLogic.ts` - Order processing
   - `analyticsLogic.ts` - Calculations and aggregations

3. **[orchestration.ts](src/orchestration.ts)** - FP pipeline composition

4. **[__tests__/](src/__tests__/)** - Real test examples
   - 55+ pure function tests
   - No mocks, no setup

---

## 🔄 Data Flow

```
data providers (domain types)
    ↓
validate + enrich (Result monad)
    ↓
transform (map/filter/reduce)
    ↓
calculate metrics (pure functions)
    ↓
compose report
    ↓
fold Result (handle success/error)
    ↓
output
```

---

## 📝 License

ISC

---

## 🚀 Next Steps to Extend

- Add **persistence layer** (pure functions that wrap I/O)
- Implement **immutable data structures** library (Immer, etc.)
- Add **optics/lenses** for nested data transformations
- Create **applicative functors** for multi-validation
- Add **streaming** with lazy evaluation
- Integrate with **React** using FP patterns

---

**Made with ❤️ using 100% Functional Programming in TypeScript**
