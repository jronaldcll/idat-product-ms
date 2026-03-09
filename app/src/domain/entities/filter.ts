export class FilterResult<T> {
  readonly items: T[];
  readonly page: number;
  readonly total: number;

  constructor(items: T[], page: number, total: number) {
    this.items = items;
    this.page = page;
    this.total = total;
  }
}
