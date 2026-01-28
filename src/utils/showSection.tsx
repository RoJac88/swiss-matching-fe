import { SearchParams } from "@solidjs/router";

export function showSection (queryParams: Partial<SearchParams>) {
  const { section } = queryParams;
  if (!section) return '';
  if (Array.isArray(section)) return section[0] || '';
  return section;
}
