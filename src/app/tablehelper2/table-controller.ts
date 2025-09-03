import { TableQuery } from "../tablehelper/server-table.types";

export interface PageResult<T> {
  items: T[];
  total: number;
}

export type Fetcher<T> = (q: TableQuery) => Promise<PageResult<T>>;

/**
 * Holds server-table state and handles fetch lifecycle.
 * Reuse this across components—just pass a `fetcher` and optional initial query.
 */
export class TableController<T> {
  rows: T[] = [];
  total = 0;
  loading = false;

  query: TableQuery = {
    page: 1,
    pageSize: 10,
    sortKey: 'id' as any,
    sortDir: 'asc',
    search: null,
    filters: {}
  };

  constructor(private readonly fetcher: Fetcher<T>, initial?: Partial<TableQuery>) {
    this.query = { ...this.query, ...(initial ?? {}) };
  }

  async onLoad(q: TableQuery) {
    this.query = { ...q };
    await this.refresh();
  }

  async refresh() {
    this.loading = true;
    try {
      const { items, total } = await this.fetcher(this.query);
      this.rows = items;
      this.total = total;
    } finally {
      this.loading = false;
    }
  }
}
