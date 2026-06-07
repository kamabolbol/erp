"use strict";
/**
 * FP Utility: Function Composition
 * Pure functional composition helpers for data transformation pipelines
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.pipeT = exports.compose = exports.pipe = void 0;
/**
 * Pipe: applies functions left-to-right
 * pipe(a, b, c)(x) = c(b(a(x)))
 */
const pipe = (...fns) => (value) => fns.reduce((acc, fn) => fn(acc), value);
exports.pipe = pipe;
/**
 * Compose: applies functions right-to-left
 * compose(a, b, c)(x) = a(b(c(x)))
 */
const compose = (...fns) => (value) => fns.reduceRight((acc, fn) => fn(acc), value);
exports.compose = compose;
/**
 * Pipe with typed transformations
 * pipeT(f1, f2, f3)(x) where f1: A=>B, f2: B=>C, f3: C=>D
 */
const pipeT = (f) => (g) => (h) => (a) => h(g(f(a)));
exports.pipeT = pipeT;
//# sourceMappingURL=pipe.js.map