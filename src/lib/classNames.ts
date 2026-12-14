/** Joins class names, skipping empty or false values. */
export function classNames(...classes: ReadonlyArray<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ')
}
