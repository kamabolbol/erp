/**
 * FP Utility: Function Composition
 * Pure functional composition helpers for data transformation pipelines
 */
/**
 * Pipe: applies functions left-to-right
 * pipe(a, b, c)(x) = c(b(a(x)))
 */
export declare const pipe: <T>(...fns: Array<(arg: T) => T>) => (value: T) => T;
/**
 * Compose: applies functions right-to-left
 * compose(a, b, c)(x) = a(b(c(x)))
 */
export declare const compose: <T>(...fns: Array<(arg: T) => T>) => (value: T) => T;
/**
 * Pipe with typed transformations
 * pipeT(f1, f2, f3)(x) where f1: A=>B, f2: B=>C, f3: C=>D
 */
export declare const pipeT: <A, B>(f: (a: A) => B) => <C>(g: (b: B) => C) => <D>(h: (c: C) => D) => (a: A) => D;
//# sourceMappingURL=pipe.d.ts.map