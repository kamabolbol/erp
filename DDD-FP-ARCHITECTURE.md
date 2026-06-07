# DDD + Functional Programming Architecture

> A **Domain-Driven Design (DDD)** + **Functional Programming (FP)** ERP system in TypeScript

## 🎯 Architecture Layers

```
┌─────────────────────────────────────────────────────────┐
│                  PRESENTATION LAYER                      │
│                     (main.ts)                            │
│         Display reports, handle user interactions        │
└──────────────────────┬──────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────┐
│                APPLICATION LAYER                         │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Use Cases (Sales Report, Create Order, etc.)     │   │
│  │ Commands & Queries (CQRS pattern)                │   │
│  │ Application Service (Orchestration & DI)         │   │
│  └──────────────────────────────────────────────────┘   │
│         (src/application/)                               │
└──────────────────────┬──────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────┐
│                   DOMAIN LAYER                           │
│  ┌──────────────────────────────────────────────────┐   │
│  │ • Types: Product, Order (entities)               │   │
│  │ • Value Objects: Money, Quantity, Price          │   │
│  │ • Aggregates: OrderAggregate, CustomerAggregate  │   │
│  │ • Events: OrderCreated, RevenueCalculated        │   │
│  │ • Business Logic: Pure FP functions              │   │
│  └──────────────────────────────────────────────────┘   │
│         (src/domain/, src/logic/)                        │
└──────────────────────┬──────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────┐
│                    DATA LAYER                            │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Pure Data Providers:                             │   │
│  │ • getAllProducts()                               │   │
│  │ • getAllOrders()                                 │   │
│  │ • getProductById()                               │   │
│  └──────────────────────────────────────────────────┘   │
│         (src/data/)                                      │
└─────────────────────────────────────────────────────────┘
```

## 📚 Layer Responsibilities

### 1. **Domain Layer** (`src/domain/`)
Pure business knowledge represented as immutable data structures and pure functions.

**Files:**
- `types.ts` - Core entity types (Product, Order)
- `valueObjects.ts` - Value objects (Money, Quantity, Email)
- `aggregates.ts` - Aggregate roots (OrderAggregate, CustomerAggregate)
- `events.ts` - Domain events (OrderCreated, RevenueCalculated)

**Key Concepts:**
- **Entities**: Product, Order (have identity)
- **Value Objects**: Money, Quantity, Price (no identity, compared by value)
- **Aggregates**: Clusters of entities/values managed as one unit
- **Events**: Immutable facts about what happened
- **Pure Business Rules**: Expressed as pure functions

### 2. **Logic Layer** (`src/logic/`)
Pure business logic functions that transform domain data.

**Files:**
- `productLogic.ts` - Filter, find, count products
- `orderLogic.ts` - Validate, enrich, process orders
- `analyticsLogic.ts` - Calculate revenue, find best seller

**Characteristics:**
- ✅ Pure functions (same input → same output)
- ✅ No side effects
- ✅ Immutable inputs/outputs
- ✅ Composable pipelines

### 3. **Data Layer** (`src/data/`)
Pure data providers - no business logic, just return data.

**Files:**
- `products.ts` - getAllProducts(), getProductById()
- `orders.ts` - getAllOrders()

**Characteristics:**
- Simple functions that return immutable data
- No validation or transformation
- Easy to replace with database/API calls

### 4. **Application Layer** (`src/application/`)
Orchestrates use cases, handles CQRS (Commands & Queries).

**Files:**
- `commands.ts` - Commands for state changes (CreateOrder)
- `queries.ts` - Queries for read-only operations (GetProduct)
- `useCases.ts` - Business workflows (GenerateSalesReport)
- `service.ts` - Application service with DI

**Characteristics:**
- Implements Use Cases
- Separates reads (Queries) from writes (Commands)
- Handles dependency injection
- Orchestrates multiple functions into workflows
- Emits domain events

### 5. **FP Utilities** (`src/utils/`)
Functional programming foundations.

**Files:**
- `pipe.ts` - Function composition (pipe, compose)
- `Option.ts` - Nullable value handling monad
- `Result.ts` - Error handling monad

---

## 🧩 Key DDD Concepts

### Value Objects
Immutable objects with no identity. Compared by their values.

```typescript
// Money value object
type Money = Readonly<{
  amount: number;
  currency: 'USD' | 'EUR';
}>;

// Operations return new instances
const addMoney = (m1: Money) => (m2: Money): Result<Money, string> => ({
  amount: m1.amount + m2.amount,
  currency: m1.currency
});
```

### Aggregates
Clusters of entities/values with a root entity managing the cluster.

```typescript
// Order Aggregate
type OrderAggregate = Readonly<{
  id: number;
  order: Order;              // Entity
  lineItems: LineItem[];     // Value objects
  status: OrderStatus;
  createdAt: Date;
}>;

// Operations are pure functions
const updateOrderStatus = (status) => (agg) => ({
  ...agg,
  status,
  updatedAt: new Date()
});
```

### Domain Events
Immutable records of things that happened.

```typescript
type OrderCreatedEvent = DomainEvent & {
  type: 'ORDER_CREATED';
  orderId: number;
  productId: number;
  quantity: number;
};

// Events collected in event bus
type EventBus = Readonly<{
  events: readonly AllDomainEvents[];
  addEvent: (event) => EventBus;
}>;
```

### Ubiquitous Language
Domain concepts expressed clearly in code:
- Product, Order, Money, Quantity
- OrderAggregate, CustomerAggregate
- enrichOrderWithProduct, calculateLineTotal
- OrderCreatedEvent, RevenueCalculatedEvent

---

## 🔄 FP Patterns

### Pure Functions

```typescript
// Pure: same input → same output, no side effects
const calculateLineTotal = (quantity: number) => (price: number): number =>
  quantity * price;

// Not pure: side effects, hidden dependencies
let total = 0;
const calculateTotal = (items) => {
  total += items.sum();  // ❌ modifies global state
  return fetch('/api/save');  // ❌ side effect
};
```

### Function Composition

```typescript
// Pipe: left-to-right composition
pipe(
  enrichOrderWithProduct(products),
  calculateLineTotal,
  sum
)(orders);

// Compose: right-to-left composition
compose(sum, map(calculateLineTotal), enrichWithProduct)(orders);
```

### Immutability

```typescript
// Create new objects instead of mutating
const updateOrder = (order) => ({
  ...order,
  status: 'completed',
  updatedAt: new Date()
});

// Never mutate:
// order.status = 'completed';  ❌
```

### Monads for Safe Operations

```typescript
// Option: safe nullable values
const getProductName = (id) => (products): Option<string> =>
  fromNullable(products.find(p => p.id === id)?.name);

// Usage: no null checks
getProductName(1)(products)
  .map(name => name.toUpperCase())
  .getOrElse('UNKNOWN');

// Result: error handling without exceptions
const validateOrder = (order): Result<Order, Error> =>
  order.quantity > 0
    ? ok(order)
    : err(new Error('Quantity must be positive'));

// Chain operations safely
validateOrder(order)
  .map(enrichWithProduct)
  .flatMap(calculateTotal)
  .fold(
    error => handleError(error),
    success => handleSuccess(success)
  );
```

---

## 🎯 Use Cases

Use cases orchestrate domain logic and data to implement business workflows.

```typescript
export const generateSalesReportUseCase = (deps) => {
  // 1. Load data (pure)
  const products = deps.getAllProducts();
  const orders = deps.getAllOrders();

  // 2. Transform (pure functions)
  const enrichedOrders = orders
    .map(validateOrderQuantity)
    .map(enrichOrderWithProduct(deps.getProductById))
    .filter(r => r.isOk())
    .map(r => r.value);

  // 3. Calculate metrics (pure)
  const revenue = calculateTotalRevenue(enrichedOrders);
  const bestSeller = findBestSellingProduct(enrichedOrders);

  // 4. Emit events (pure - no side effects)
  const events = [
    createRevenueCalculatedEvent(revenue, orders.length)
  ];

  // 5. Return result
  return ok({ report, events });
};
```

---

## 🔍 CQRS Pattern

### Queries (Read-Only)
```typescript
const query = getProductQuery(1);
handler(query, deps) // → Result<Product | null>
```

### Commands (Write Operations)
```typescript
const command = createOrderCommand(order, productId);
handler(command, deps) // → Result<{ orderId, events }>
```

### Dispatcher
```typescript
const dispatcher = createCommandDispatcher(deps);
dispatcher(command) // routes to appropriate handler
```

---

## 🧪 Testing

Pure functions are trivial to test - no mocking needed:

```typescript
describe('Product Logic', () => {
  it('should filter products by price', () => {
    const products = [
      { id: 1, name: 'Laptop', price: 1000 },
      { id: 2, name: 'Mouse', price: 50 }
    ];

    const result = filterProductsByPrice(100)(products);
    expect(result).toHaveLength(1);
  });
});
```

**Test Coverage:** 63 tests, 100% passing ✅

---

## 📊 Project Structure

```
src/
├── domain/                    # Business knowledge
│   ├── types.ts              # Entities (Product, Order)
│   ├── valueObjects.ts       # Value objects (Money, Quantity)
│   ├── aggregates.ts         # Aggregates (OrderAggregate)
│   ├── events.ts             # Domain events
│   └── index.ts
│
├── logic/                     # Business logic (pure functions)
│   ├── productLogic.ts
│   ├── orderLogic.ts
│   ├── analyticsLogic.ts
│   └── index.ts
│
├── data/                      # Data providers
│   ├── products.ts
│   ├── orders.ts
│   └── index.ts
│
├── application/               # Application layer (use cases, CQRS)
│   ├── commands.ts           # Command handlers
│   ├── queries.ts            # Query handlers
│   ├── useCases.ts           # Business workflows
│   ├── service.ts            # Application service + DI
│   └── index.ts
│
├── utils/                     # FP utilities
│   ├── pipe.ts               # Composition
│   ├── Option.ts             # Nullable monad
│   ├── Result.ts             # Error monad
│   └── index.ts
│
├── __tests__/                 # Comprehensive tests (63 passing)
│   ├── utils.test.ts
│   ├── logic.test.ts
│   ├── integration.test.ts
│   ├── application.test.ts
│
├── orchestration.ts          # Legacy FP pipeline (kept for reference)
├── main.ts                   # Entry point - uses Application Service
├── tsconfig.json
├── jest.config.js
├── package.json
└── README.md (this file)
```

---

## 🚀 Getting Started

### Install
```bash
npm install
```

### Run Application
```bash
npm run dev              # Run with ts-node
npm run build && npm start  # Compiled version
```

### Run Tests
```bash
npm test                 # All 63 tests pass ✅
npm run test:watch     # Watch mode
npm run test:coverage  # Coverage report
```

### Example Output
```
🚀 === DDD + FP ERP SYSTEM ===

📊 Sales Report:
  Total Revenue: $7,250
  Total Orders: 3
  Average Order Value: $2,416.67

🏆 Best Seller Product:
  - Name: Mouse
  - Price: $50

💎 Premium Products (>$500):
  - Laptop: $3000

📋 Domain Events Emitted:
  1. REVENUE_CALCULATED @ 2026-06-07T18:45:50.392Z

✅ Report generated successfully using DDD + FP patterns!
```

---

## 🎓 Learning Path

1. **Start with**: `src/domain/types.ts` - Understand core entities
2. **Then**: `src/logic/analyticsLogic.ts` - See pure functions in action
3. **Then**: `src/utils/Option.ts` & `Result.ts` - Understand monads
4. **Then**: `src/application/useCases.ts` - See orchestration
5. **Finally**: `src/__tests__/` - Study test patterns

---

## 🏆 Best Practices Demonstrated

✅ **Domain-Driven Design**
- Ubiquitous language
- Aggregates and value objects
- Domain events
- Separation of concerns

✅ **Functional Programming**
- Pure functions everywhere
- Immutability by default
- Function composition
- Monads for safe operations

✅ **Software Architecture**
- Layered architecture (Domain → Logic → Application)
- Dependency injection
- CQRS pattern
- Event sourcing ready

✅ **Type Safety**
- Full TypeScript strict mode
- Readonly everywhere
- Result types for errors
- Option types for nullable values

✅ **Testability**
- Pure functions = trivial to test
- No mocking needed
- 63 comprehensive tests
- 100% passing ✅

---

## 🔗 Clean Architecture Principles

This project implements:
- ✅ **Independence of Frameworks** - No framework dependencies in business logic
- ✅ **Testability** - Pure functions with no setup needed
- ✅ **Independence of UI** - Business logic doesn't know about presentation
- ✅ **Independence of Database** - Easy to swap data providers
- ✅ **Independence of any external agency** - All side effects are external

---

**Made with ❤️ using Domain-Driven Design + Functional Programming in TypeScript**
