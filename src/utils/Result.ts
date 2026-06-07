/**
 * FP Monad: Result<T, E>
 * Represents success (Ok<T>) or failure (Err<E>)
 * Functional error handling without exceptions
 */

export interface Result<T, E> {
  readonly tag: 'ok' | 'err';
  readonly value?: T;
  readonly error?: E;
  map<U>(fn: (t: T) => U): Result<U, E>;
  mapError<F>(fn: (e: E) => F): Result<T, F>;
  flatMap<U>(fn: (t: T) => Result<U, E>): Result<U, E>;
  fold<R>(onErr: (e: E) => R, onOk: (t: T) => R): R;
  isOk(): boolean;
  isErr(): boolean;
}

class Ok<T, E> implements Result<T, E> {
  readonly tag = 'ok';
  constructor(readonly value: T) {}

  map<U>(fn: (t: T) => U): Result<U, E> {
    return new Ok(fn(this.value));
  }

  mapError<F>(_fn: (e: E) => F): Result<T, F> {
    return new Ok(this.value);
  }

  flatMap<U>(fn: (t: T) => Result<U, E>): Result<U, E> {
    return fn(this.value);
  }

  fold<R>(_onErr: (e: E) => R, onOk: (t: T) => R): R {
    return onOk(this.value);
  }

  isOk(): boolean {
    return true;
  }

  isErr(): boolean {
    return false;
  }
}

class Err<T, E> implements Result<T, E> {
  readonly tag = 'err';
  constructor(readonly error: E) {}

  map<U>(_fn: (t: T) => U): Result<U, E> {
    return new Err(this.error);
  }

  mapError<F>(fn: (e: E) => F): Result<T, F> {
    return new Err(fn(this.error));
  }

  flatMap<U>(_fn: (t: T) => Result<U, E>): Result<U, E> {
    return new Err(this.error);
  }

  fold<R>(onErr: (e: E) => R, _onOk: (t: T) => R): R {
    return onErr(this.error);
  }

  isOk(): boolean {
    return false;
  }

  isErr(): boolean {
    return true;
  }
}

/**
 * Constructors
 */
export const ok = <T, E>(value: T): Result<T, E> => new Ok(value);
export const err = <T, E>(error: E): Result<T, E> => new Err(error);

/**
 * Wrap a function that might throw
 */
export const tryCatch = <T, E>(fn: () => T, mapError: (e: any) => E): Result<T, E> => {
  try {
    return ok(fn());
  } catch (e) {
    return err(mapError(e));
  }
};

/**
 * Map over Result value
 */
export const mapResult = <T, E, U>(fn: (t: T) => U) => (result: Result<T, E>): Result<U, E> =>
  result.map(fn);

/**
 * FlatMap over Result
 */
export const flatMapResult = <T, E, U>(fn: (t: T) => Result<U, E>) => (result: Result<T, E>): Result<U, E> =>
  result.flatMap(fn);

/**
 * Fold over Result
 */
export const foldResult = <T, E, R>(onErr: (e: E) => R, onOk: (t: T) => R) => (result: Result<T, E>): R =>
  result.fold(onErr, onOk);
