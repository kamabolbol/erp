/**
 * FP Monad: Option<T>
 * Represents an optional value: Some(value) or None
 * Safely handles null/undefined without try-catch
 */

export interface Option<T> {
  readonly tag: 'some' | 'none';
  readonly value?: T;
  map<U>(fn: (t: T) => U): Option<U>;
  flatMap<U>(fn: (t: T) => Option<U>): Option<U>;
  getOrElse(fallback: T): T;
  isSome(): boolean;
  isNone(): boolean;
}

class Some<T> implements Option<T> {
  readonly tag = 'some';
  constructor(readonly value: T) {}

  map<U>(fn: (t: T) => U): Option<U> {
    return new Some(fn(this.value));
  }

  flatMap<U>(fn: (t: T) => Option<U>): Option<U> {
    return fn(this.value);
  }

  getOrElse(_fallback: T): T {
    return this.value;
  }

  isSome(): boolean {
    return true;
  }

  isNone(): boolean {
    return false;
  }
}

class None<T> implements Option<T> {
  readonly tag = 'none';

  map<U>(_fn: (t: T) => U): Option<U> {
    return new None();
  }

  flatMap<U>(_fn: (t: T) => Option<U>): Option<U> {
    return new None();
  }

  getOrElse(fallback: T): T {
    return fallback;
  }

  isSome(): boolean {
    return false;
  }

  isNone(): boolean {
    return true;
  }
}

/**
 * Constructors
 */
export const some = <T>(value: T): Option<T> => new Some(value);
export const none = <T>(): Option<T> => new None<T>();

/**
 * Lift a nullable value into Option
 */
export const fromNullable = <T>(value: T | null | undefined): Option<T> =>
  value != null ? some(value) : none();

/**
 * Extract value if Some, otherwise use default
 */
export const getOrElse = <T>(fallback: T) => (opt: Option<T>): T =>
  opt.getOrElse(fallback);

/**
 * Map over Option
 */
export const mapOption = <T, U>(fn: (t: T) => U) => (opt: Option<T>): Option<U> =>
  opt.map(fn);

/**
 * FlatMap over Option
 */
export const flatMapOption = <T, U>(fn: (t: T) => Option<U>) => (opt: Option<T>): Option<U> =>
  opt.flatMap(fn);
