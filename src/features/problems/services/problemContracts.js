export const PAGE_SIZE = 20;
export function unwrapList(response) {
  const value = response.data?.data ?? response.data;
  if (!Array.isArray(value)) throw new Error('The server returned an unexpected list response.');
  return value;
}
export function buildProblemParams(filters) {
  const params = {
    page: Math.max(1, Number.parseInt(filters.page, 10) || 1),
    limit: PAGE_SIZE
  };
  if (filters.search?.trim()) params.search = filters.search.trim();
  if (filters.difficulty) params.difficulty = filters.difficulty;
  if (filters.tag) params.tags = filters.tag;
  if (filters.company) params.company = filters.company;
  return params;
}
