import type { Mock } from './spy.js';

type MockFactory = (implementation?: (...args: unknown[]) => unknown) => Mock;

/**
 * Clones module exports, preserving cycles and replacing callable exports with mocks.
 * @param module Module object, exports, or module value being processed.
 * @param spy Whether generated mocks should preserve original implementations.
 * @param createMock Factory used to create tracked mock functions.
 * @returns The unknown produced by automock.
 */
export function automock(module: unknown, spy: boolean, createMock: MockFactory): unknown {
  const seen = new WeakMap<object, unknown>();

  /**
   * Copies property descriptors while cloning values and honoring a key filter.
   * @param source Source text or object to transform.
   * @param target Destination object or runtime target to update.
   * @param skip Predicate or condition controlling whether an item is skipped.
   * @returns Nothing.
   */
  function copyProperties(source: object, target: object, skip: (key: PropertyKey) => boolean): void {
    for (const key of Reflect.ownKeys(source)) {
      if (skip(key)) {
        continue;
      }

      const descriptor = Object.getOwnPropertyDescriptor(source, key);

      if (!descriptor) {
        continue;
      }
      if ('value' in descriptor) {
        descriptor.value = copy(descriptor.value);
      } else {
        if (descriptor.get) {
          descriptor.get = copy(descriptor.get) as () => unknown;
        }
        if (descriptor.set) {
          descriptor.set = copy(descriptor.set) as (value: unknown) => void;
        }
      }

      Object.defineProperty(target, key, descriptor);
    }
  }

  /**
   * Clones export values while preserving cycles and replacing callable values with mocks.
   * @param sourceValue Source value being copied or transformed.
   * @returns The unknown produced by copy.
   */
  function copy(sourceValue: unknown): unknown {
    if ((typeof sourceValue !== 'object' || sourceValue === null) && typeof sourceValue !== 'function') {
      return sourceValue;
    }
    if (seen.has(sourceValue)) {
      return seen.get(sourceValue);
    }
    if (typeof sourceValue === 'function') {
      return copyFunction(sourceValue);
    }
    if (Array.isArray(sourceValue)) {
      return spy ? sourceValue : [];
    }

    const tag = Object.prototype.toString.call(sourceValue);

    if (tag !== '[object Object]' && tag !== '[object Module]') {
      return sourceValue;
    }

    const clone = Object.create(Object.getPrototypeOf(sourceValue));

    seen.set(sourceValue, clone);

    if (tag === '[object Module]') {
      for (const [key, exported] of Object.entries(sourceValue)) {
        Reflect.set(clone, key, copy(exported));
      }
    } else {
      copyProperties(sourceValue, clone, () => false);
    }

    return clone;
  }

  /**
   * Preserves callable prototypes while creating a mock for each original function.
   * @param value Value being processed.
   * @returns The Mock produced by copyFunction.
   */
  function copyFunction(value: Function): Mock {
    const mock: Mock = createMock(
      spy
        ? /**
           * function.
           * @param this Receiver value used as the function context.
           * @param args Arguments supplied to the function or mock call.
           * @returns The unknown produced by function.
           */
          function (this: unknown, ...args: unknown[]): unknown {
            return this instanceof mock ? Reflect.construct(value, args, mock) : Reflect.apply(value, this, args);
          }
        : undefined,
    ).mockName(value.name);

    seen.set(value, mock);

    if (value.prototype && typeof value.prototype === 'object') {
      const prototype = Object.create(value.prototype);

      seen.set(value.prototype, prototype);
      const keys = new Set<PropertyKey>(['constructor']);

      for (
        let ancestor = value.prototype;
        ancestor && ancestor !== Object.prototype;
        ancestor = Object.getPrototypeOf(ancestor)
      ) {
        copyProperties(ancestor, prototype, (key) => keys.has(key));

        for (const key of Reflect.ownKeys(ancestor)) {
          keys.add(key);
        }
      }

      Object.defineProperty(prototype, 'constructor', {
        value: mock,
        configurable: true,
        writable: true,
      });
      mock.prototype = prototype;
    }

    for (
      let ancestor = value;
      ancestor && ancestor !== Function.prototype;
      ancestor = Object.getPrototypeOf(ancestor)
    ) {
      copyProperties(ancestor, mock, (key) => Object.hasOwn(mock, key));
    }

    return mock;
  }

  return copy(module);
}
