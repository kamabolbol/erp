/**
 * Unit Tests: FP Utils (Monads and Composition)
 * 
 * These tests demonstrate how pure functions are easy to test:
 * - No setup/teardown
 * - No side effects
 * - Deterministic results
 * - Fast execution
 */

import { Option, some, none, fromNullable } from '../utils/Option';
import { Result, ok, err, tryCatch } from '../utils/Result';

describe('Option Monad', () => {
  describe('some and none', () => {
    it('should create Some value', () => {
      const value = some(42);
      expect(value.isSome()).toBe(true);
      expect(value.isNone()).toBe(false);
      expect(value.getOrElse(0)).toBe(42);
    });

    it('should create None value', () => {
      const value: Option<number> = none();
      expect(value.isSome()).toBe(false);
      expect(value.isNone()).toBe(true);
      expect(value.getOrElse(99)).toBe(99);
    });
  });

  describe('map', () => {
    it('should transform Some value', () => {
      const result = some(5).map((x) => x * 2);
      expect(result.getOrElse(0)).toBe(10);
    });

    it('should not transform None value', () => {
      const result: Option<number> = none<number>().map((x) => x * 2);
      expect(result.getOrElse(0)).toBe(0);
    });
  });

  describe('flatMap', () => {
    it('should chain Some values', () => {
      const result = some(5).flatMap((x) => some(x * 2));
      expect(result.getOrElse(0)).toBe(10);
    });

    it('should return None if inner result is None', () => {
      const result: Option<number> = some(5).flatMap(() => none());
      expect(result.isNone()).toBe(true);
    });
  });

  describe('fromNullable', () => {
    it('should wrap non-null value', () => {
      const result = fromNullable('hello');
      expect(result.isSome()).toBe(true);
      expect(result.getOrElse('default')).toBe('hello');
    });

    it('should return None for null', () => {
      const result = fromNullable(null);
      expect(result.isNone()).toBe(true);
    });

    it('should return None for undefined', () => {
      const result = fromNullable(undefined);
      expect(result.isNone()).toBe(true);
    });
  });
});

describe('Result Monad', () => {
  describe('ok and err', () => {
    it('should create Ok value', () => {
      const result: Result<number, string> = ok(42);
      expect(result.isOk()).toBe(true);
      expect(result.isErr()).toBe(false);
    });

    it('should create Err value', () => {
      const result: Result<number, string> = err('error message');
      expect(result.isOk()).toBe(false);
      expect(result.isErr()).toBe(true);
    });
  });

  describe('map', () => {
    it('should transform Ok value', () => {
      const result = ok(5).map((x) => x * 2);
      expect(result.fold(
        () => 0,
        (val) => val
      )).toBe(10);
    });

    it('should not transform Err value', () => {
      const result: Result<number, string> = err<number, string>('error');
      const transformed = result.map((x: number) => x * 2);
      expect(transformed.isErr()).toBe(true);
    });
  });

  describe('flatMap', () => {
    it('should chain Ok values', () => {
      const result = ok(5).flatMap((x) => ok(x * 2));
      expect(result.fold(
        () => 0,
        (val) => val
      )).toBe(10);
    });

    it('should return first error in chain', () => {
      const result: Result<number, string> = ok<number, string>(5).flatMap(() => err<number, string>('error'));
      expect(result.isErr()).toBe(true);
    });
  });

  describe('fold', () => {
    it('should handle Ok case', () => {
      const result = ok(5).fold(
        () => 'error',
        (val) => `success: ${val}`
      );
      expect(result).toBe('success: 5');
    });

    it('should handle Err case', () => {
      const result = err('failed').fold(
        (err) => `error: ${err}`,
        () => 'success'
      );
      expect(result).toBe('error: failed');
    });
  });

  describe('tryCatch', () => {
    it('should catch errors and convert to Result', () => {
      const result = tryCatch(
        () => {
          throw new Error('oops');
        },
        (e) => (e as Error).message
      );
      expect(result.isErr()).toBe(true);
    });

    it('should wrap successful computation', () => {
      const result = tryCatch(
        () => 42,
        (e) => 'error'
      );
      expect(result.isOk()).toBe(true);
      expect(result.fold(() => 0, (val) => val)).toBe(42);
    });
  });
});
