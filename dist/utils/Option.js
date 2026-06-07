"use strict";
/**
 * FP Monad: Option<T>
 * Represents an optional value: Some(value) or None
 * Safely handles null/undefined without try-catch
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.flatMapOption = exports.mapOption = exports.getOrElse = exports.fromNullable = exports.none = exports.some = void 0;
class Some {
    constructor(value) {
        this.value = value;
        this.tag = 'some';
    }
    map(fn) {
        return new Some(fn(this.value));
    }
    flatMap(fn) {
        return fn(this.value);
    }
    getOrElse(_fallback) {
        return this.value;
    }
    isSome() {
        return true;
    }
    isNone() {
        return false;
    }
}
class None {
    constructor() {
        this.tag = 'none';
    }
    map(_fn) {
        return new None();
    }
    flatMap(_fn) {
        return new None();
    }
    getOrElse(fallback) {
        return fallback;
    }
    isSome() {
        return false;
    }
    isNone() {
        return true;
    }
}
/**
 * Constructors
 */
const some = (value) => new Some(value);
exports.some = some;
const none = () => new None();
exports.none = none;
/**
 * Lift a nullable value into Option
 */
const fromNullable = (value) => value != null ? (0, exports.some)(value) : (0, exports.none)();
exports.fromNullable = fromNullable;
/**
 * Extract value if Some, otherwise use default
 */
const getOrElse = (fallback) => (opt) => opt.getOrElse(fallback);
exports.getOrElse = getOrElse;
/**
 * Map over Option
 */
const mapOption = (fn) => (opt) => opt.map(fn);
exports.mapOption = mapOption;
/**
 * FlatMap over Option
 */
const flatMapOption = (fn) => (opt) => opt.flatMap(fn);
exports.flatMapOption = flatMapOption;
//# sourceMappingURL=Option.js.map