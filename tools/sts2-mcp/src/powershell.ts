import { Array as Arr, String as Str, pipe } from "effect";

export const quote = (value: string): string => `'${pipe(value, Str.replaceAll("'", "''"))}'`;

export const list = (values: readonly string[]): string =>
  pipe(values, Arr.map(quote), Arr.join(","));
