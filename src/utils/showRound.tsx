import { SearchParams } from "@solidjs/router";

export  function showRound(queryParams: Partial<SearchParams>) {
  const { round } = queryParams;
  if (!round) return 0;
  if (Array.isArray(round)) return Number(round[0]) || 0;
  return Number(round);
}; 

