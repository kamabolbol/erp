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
/**
 * Constructors
 */
export declare const ok: <T, E>(value: T) => Result<T, E>;
export declare const err: <T, E>(error: E) => Result<T, E>;
/**
 * Wrap a function that might throw
 */
export declare const tryCatch: <T, E>(fn: () => T, mapError: (e: any) => E) => Result<T, E>;
/**
 * Map over Result value
 */
export declare const mapResult: <T, E, U>(fn: (t: T) => U) => (result: Result<T, E>) => Result<U, E>;
/**
 * FlatMap over Result
 */
export declare const flatMapResult: <T, E, U>(fn: (t: T) => Result<U, E>) => (result: Result<T, E>) => Result<U, E>;
/**
 * Fold over Result
 */
export declare const foldResult: <T, E, R>(onErr: (e: E) => R, onOk: (t: T) => R) => (result: Result<T, E>) => R;
//# sourceMappingURL=Result.d.ts.map