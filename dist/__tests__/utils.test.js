"use strict";
/**
 * Unit Tests: FP Utils (Monads and Composition)
 *
 * These tests demonstrate how pure functions are easy to test:
 * - No setup/teardown
 * - No side effects
 * - Deterministic results
 * - Fast execution
 */
Object.defineProperty(exports, "__esModule", { value: true });
const Option_1 = require("../utils/Option");
const Result_1 = require("../utils/Result");
describe('Option Monad', () => {
    describe('some and none', () => {
        it('should create Some value', () => {
            const value = (0, Option_1.some)(42);
            expect(value.isSome()).toBe(true);
            expect(value.isNone()).toBe(false);
            expect(value.getOrElse(0)).toBe(42);
        });
        it('should create None value', () => {
            const value = (0, Option_1.none)();
            expect(value.isSome()).toBe(false);
            expect(value.isNone()).toBe(true);
            expect(value.getOrElse(99)).toBe(99);
        });
    });
    describe('map', () => {
        it('should transform Some value', () => {
            const result = (0, Option_1.some)(5).map((x) => x * 2);
            expect(result.getOrElse(0)).toBe(10);
        });
        it('should not transform None value', () => {
            const result = (0, Option_1.none)().map((x) => x * 2);
            expect(result.getOrElse(0)).toBe(0);
        });
    });
    describe('flatMap', () => {
        it('should chain Some values', () => {
            const result = (0, Option_1.some)(5).flatMap((x) => (0, Option_1.some)(x * 2));
            expect(result.getOrElse(0)).toBe(10);
        });
        it('should return None if inner result is None', () => {
            const result = (0, Option_1.some)(5).flatMap(() => (0, Option_1.none)());
            expect(result.isNone()).toBe(true);
        });
    });
    describe('fromNullable', () => {
        it('should wrap non-null value', () => {
            const result = (0, Option_1.fromNullable)('hello');
            expect(result.isSome()).toBe(true);
            expect(result.getOrElse('default')).toBe('hello');
        });
        it('should return None for null', () => {
            const result = (0, Option_1.fromNullable)(null);
            expect(result.isNone()).toBe(true);
        });
        it('should return None for undefined', () => {
            const result = (0, Option_1.fromNullable)(undefined);
            expect(result.isNone()).toBe(true);
        });
    });
});
describe('Result Monad', () => {
    describe('ok and err', () => {
        it('should create Ok value', () => {
            const result = (0, Result_1.ok)(42);
            expect(result.isOk()).toBe(true);
            expect(result.isErr()).toBe(false);
        });
        it('should create Err value', () => {
            const result = (0, Result_1.err)('error message');
            expect(result.isOk()).toBe(false);
            expect(result.isErr()).toBe(true);
        });
    });
    describe('map', () => {
        it('should transform Ok value', () => {
            const result = (0, Result_1.ok)(5).map((x) => x * 2);
            expect(result.fold(() => 0, (val) => val)).toBe(10);
        });
        it('should not transform Err value', () => {
            const result = (0, Result_1.err)('error');
            const transformed = result.map((x) => x * 2);
            expect(transformed.isErr()).toBe(true);
        });
    });
    describe('flatMap', () => {
        it('should chain Ok values', () => {
            const result = (0, Result_1.ok)(5).flatMap((x) => (0, Result_1.ok)(x * 2));
            expect(result.fold(() => 0, (val) => val)).toBe(10);
        });
        it('should return first error in chain', () => {
            const result = (0, Result_1.ok)(5).flatMap(() => (0, Result_1.err)('error'));
            expect(result.isErr()).toBe(true);
        });
    });
    describe('fold', () => {
        it('should handle Ok case', () => {
            const result = (0, Result_1.ok)(5).fold(() => 'error', (val) => `success: ${val}`);
            expect(result).toBe('success: 5');
        });
        it('should handle Err case', () => {
            const result = (0, Result_1.err)('failed').fold((err) => `error: ${err}`, () => 'success');
            expect(result).toBe('error: failed');
        });
    });
    describe('tryCatch', () => {
        it('should catch errors and convert to Result', () => {
            const result = (0, Result_1.tryCatch)(() => {
                throw new Error('oops');
            }, (e) => e.message);
            expect(result.isErr()).toBe(true);
        });
        it('should wrap successful computation', () => {
            const result = (0, Result_1.tryCatch)(() => 42, (e) => 'error');
            expect(result.isOk()).toBe(true);
            expect(result.fold(() => 0, (val) => val)).toBe(42);
        });
    });
});
//# sourceMappingURL=utils.test.js.map