export function matchIsNonEmptyArray<Item>(
  array: Item[]
): array is [Item, ...Item[]] {
  return array.length > 0
}
