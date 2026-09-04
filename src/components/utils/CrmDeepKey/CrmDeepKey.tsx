/**
 * Recursively generates deep key paths for a given object type.
 *
 * @template T - The object type to extract keys from.
 * @template Prefix - (Optional) Prefix for key paths, used for recursion.
 *
 * @example
 * type FormValues = {
 *   user: {
 *     name: string;
 *     address: {
 *       city: string;
 *       zip: string;
 *     };
 *   };
 * };
 *
 * type Keys = PxDeepKey<FormValues>;
 * // "user" | "user.name" | "user.address" | "user.address.city" | "user.address.zip"
 *
 * This utility allows type-safe deep path autocompletion for nested structures.
 */
export type CrmDeepKey<T, Prefix extends string = ''> = T extends object
  ? {
      [K in keyof T]: K extends string ? `${Prefix}${K}` | CrmDeepKey<T[K], `${Prefix}${K}.`> : never
    }[keyof T]
  : never
