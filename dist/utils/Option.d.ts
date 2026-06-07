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
/**
 * Constructors
 */
export declare const some: <T>(value: T) => Option<T>;
export declare const none: <T>() => Option<T>;
/**
 * Lift a nullable value into Option
 */
export declare const fromNullable: <T>(value: T | null | undefined) => Option<T>;
/**
 * Extract value if Some, otherwise use default
 */
export declare const getOrElse: <T>(fallback: T) => (opt: Option<T>) => T;
/**
 * Map over Option
 */
export declare const mapOption: <T, U>(fn: (t: T) => U) => (opt: Option<T>) => Option<U>;
/**
 * FlatMap over Option
 */
export declare const flatMapOption: <T, U>(fn: (t: T) => Option<U>) => (opt: Option<T>) => Option<U>;
//# sourceMappingURL=Option.d.ts.map