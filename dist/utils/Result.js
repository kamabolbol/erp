"use strict";
/**
 * FP Monad: Result<T, E>
 * Represents success (Ok<T>) or failure (Err<E>)
 * Functional error handling without exceptions
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.foldResult = exports.flatMapResult = exports.mapResult = exports.tryCatch = exports.err = exports.ok = void 0;
class Ok {
    constructor(value) {
        this.value = value;
        this.tag = 'ok';
    }
    map(fn) {
        return new Ok(fn(this.value));
    }
    mapError(_fn) {
        return new Ok(this.value);
    }
    flatMap(fn) {
        return fn(this.value);
    }
    fold(_onErr, onOk) {
        return onOk(this.value);
    }
    isOk() {
        return true;
    }
    isErr() {
        return false;
    }
}
class Err {
    constructor(error) {
        this.error = error;
        this.tag = 'err';
    }
    map(_fn) {
        return new Err(this.error);
    }
    mapError(fn) {
        return new Err(fn(this.error));
    }
    flatMap(_fn) {
        return new Err(this.error);
    }
    fold(onErr, _onOk) {
        return onErr(this.error);
    }
    isOk() {
        return false;
    }
    isErr() {
        return true;
    }
}
/**
 * Constructors
 */
const ok = (value) => new Ok(value);
exports.ok = ok;
const err = (error) => new Err(error);
exports.err = err;
/**
 * Wrap a function that might throw
 */
const tryCatch = (fn, mapError) => {
    try {
        return (0, exports.ok)(fn());
    }
    catch (e) {
        return (0, exports.err)(mapError(e));
    }
};
exports.tryCatch = tryCatch;
/**
 * Map over Result value
 */
const mapResult = (fn) => (result) => result.map(fn);
exports.mapResult = mapResult;
/**
 * FlatMap over Result
 */
const flatMapResult = (fn) => (result) => result.flatMap(fn);
exports.flatMapResult = flatMapResult;
/**
 * Fold over Result
 */
const foldResult = (onErr, onOk) => (result) => result.fold(onErr, onOk);
exports.foldResult = foldResult;
//# sourceMappingURL=Result.js.map