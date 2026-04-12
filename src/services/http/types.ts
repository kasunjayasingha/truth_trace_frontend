/** Shared API response shapes used across services. */
export type Paginated<T> = {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
};
