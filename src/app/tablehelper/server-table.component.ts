// src/app/shared/server-table/server-table.component.ts
import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges, HostListener } from '@angular/core';
import { ColumnDef, ActionsConfig, TableQuery, LayoutConfig } from './server-table.types';

@Component({
  selector: 'app-server-table',
  templateUrl: './server-table.component.html',
  styleUrls: ['./server-table.component.css']
})
export class ServerTableComponent implements OnChanges {
  // ---------- data & server state ----------
  @Input() items: any[] = [];
  @Input() total = 0;

  @Input() columns: ColumnDef[] = [];

  @Input() page = 1;               // 1-based
  @Input() pageSize = 10;
  @Input() pageSizeOptions: number[] = [5, 10, 20, 50];
  @Input() sortKey: string | null = null;
  @Input() sortDir: 'asc' | 'desc' | null = null;
  @Input() search: string | null = null;
  @Input() filters: Record<string, any> = {};

  @Input() loading = false;

  @Input() rowIdKey = 'id';
  @Input() selectionEnabled = true;
  selectedIds = new Set<any>();
  allOnPageSelected = false;

  // ---------- appearance ----------
  @Input() striped = true;
  @Input() hover = true;
  @Input() bordered = true;
  @Input() small = false;
  @Input() responsive = true;
  @Input() tableClass = '';

  @Input() layout: LayoutConfig = { align: 'left' };

  @Input() actions: ActionsConfig = { show: false, mode: 'icons', items: [] };

  // ---------- outputs ----------
  @Output() load = new EventEmitter<TableQuery>();
  @Output() action = new EventEmitter<{ id: string; row: any; index: number }>();
  @Output() selectionChange = new EventEmitter<Set<any>>();
  @Output() rowClick = new EventEmitter<{ row: any; index: number }>();

  @Input() showAddButton = false;
  @Input() addButtonLabel = 'Add User';
  @Input() addIconClass = 'bi bi-plus';

  @Input() addButtonMinWidth: number | null = 120;  // keeps from squishing
  @Input() addButtonWidth: number | null = null;    // fixed width if you want it
  @Input() addButtonSize: 'sm' | 'md' | 'lg' = 'md';
  @Input() addButtonClass = 'btn-primary';          // e.g. 'btn-success'

  // search box width controls (optional)
  @Input() searchMinWidth: number | null = 220;
  @Input() searchMaxWidth: number | null = 360;
  @Output() add = new EventEmitter<void>();

  @Input() paginationEnabled = false;          // show/hide bottom pager
@Input() showPageSizeControl = false;        // show/hide "Page size" control (top-left)
@Input() showHeaderSelectAll = false;        // show/hide ONLY the header select-all checkbox

@Input() tableTitle = '';                             // e.g. "Vendor Specializations"
@Input() showTableTitle = true;                       // toggle title on/off
@Input() tableTitleClass = 'h6 mb-0 fw-semibold';     // customize typography
@Input() tableTitleIconClass: string | null = null;   // optional icon (e.g. 'bi bi-people')
@Input() tableTitleTooltip: string | null = null;

// (you already have)

  openDropdownRowIndex: number | null = null;

  ngOnChanges(ch: SimpleChanges): void {
    this.syncHeaderCheckbox();
  }

  // ---------- queries / math moved out of template ----------
  get totalPages(): number {
    return Math.max(1, Math.ceil(this.total / this.pageSize));
  }

  pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  private currentQuery(): TableQuery {
    return {
      page: this.page,
      pageSize: this.pageSize,
      sortKey: this.sortKey,
      sortDir: this.sortDir,
      search: this.search,
      filters: this.filters
    };
  }

  requestLoad(resetPage = false) {
    if (resetPage) this.page = 1;
    this.load.emit(this.currentQuery());
  }

  // sorting
  toggleSort(col: ColumnDef) {
    if (!col.sortable) return;
    if (this.sortKey !== col.key) {
      this.sortKey = col.key;
      this.sortDir = 'asc';
    } else {
      this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc';
    }
    this.requestLoad(true);
  }

  // pager
  setPageSize(size: number) {
    this.pageSize = +size;
    this.requestLoad(true);
  }

  setPage(p: number) {
    this.page = Math.min(Math.max(1, p), this.totalPages);
    this.requestLoad(false);
  }

  // search
  onSearchChange(val: string) {
    this.search = val;
    this.requestLoad(true);
  }

  // layout styles
  containerStyle(): any {
    const vm = this.layout || {};
    const s: any = {};
    if (vm.width) s.width = vm.width;
    if (vm.minWidth) s.minWidth = vm.minWidth;
    if (vm.padding) s.padding = vm.padding;

    if (vm.margin) s.margin = vm.margin;
    else {
      if (vm.align === 'center') { s.marginLeft = 'auto'; s.marginRight = 'auto'; }
      else if (vm.align === 'right') { s.marginLeft = 'auto'; s.marginRight = '0'; }
    }
    return s;
  }

  // cell rendering
  cellText(col: ColumnDef, row: any): string {
    const raw = row?.[col.key];
    if (col.formatter) return col.formatter(raw, row);
    return raw == null ? '' : String(raw);
  }

  cellBadgeClass(col: ColumnDef, row: any): string {
    const raw = row?.[col.key];
    if (!col.badgeClassMap) return 'badge bg-secondary';
    const key = raw == null ? '' : String(raw);
    return col.badgeClassMap[key] || 'badge bg-secondary';
  }

  // actions
  showAction(ai: any, row: any): boolean {
    return ai?.showIf ? !!ai.showIf(row) : true;
  }

  onActionClick(ai: any, row: any, idx: number) {
    if (ai?.confirm && !confirm(ai.confirm)) return;
    this.action.emit({ id: ai.id, row, index: idx });
    this.openDropdownRowIndex = null;
  }

  // selection
  rowId(row: any) { return row?.[this.rowIdKey]; }

  toggleRowSelection(row: any, checked: boolean) {
    const id = this.rowId(row);
    if (id == null) return;
    if (checked) this.selectedIds.add(id);
    else this.selectedIds.delete(id);
    this.syncHeaderCheckbox();
    this.selectionChange.emit(new Set(this.selectedIds));
  }

  toggleSelectAll(checked: boolean) {
    if (checked) {
      for (const r of this.items) {
        const id = this.rowId(r);
        if (id != null) this.selectedIds.add(id);
      }
    } else {
      for (const r of this.items) {
        const id = this.rowId(r);
        if (id != null) this.selectedIds.delete(id);
      }
    }
    this.syncHeaderCheckbox();
    this.selectionChange.emit(new Set(this.selectedIds));
  }

  isRowChecked(row: any): boolean {
    const id = this.rowId(row);
    return id != null && this.selectedIds.has(id);
  }

  private syncHeaderCheckbox() {
    if (!this.selectionEnabled || !this.items?.length) {
      this.allOnPageSelected = false;
      return;
    }
    this.allOnPageSelected = this.items.every(r => {
      const id = this.rowId(r);
      return id != null && this.selectedIds.has(id);
    });
  }

  // dropdown close when clicking elsewhere
  @HostListener('document:click', ['$event'])
  onDocClick(ev: MouseEvent) {
    const target = ev.target as HTMLElement;
    if (!target.closest('.st-dropdown')) {
      this.openDropdownRowIndex = null;
    }
  }

  get addBtnClassString(): string {
  const base = 'btn d-inline-flex align-items-center ms-2 flex-shrink-0 text-nowrap';
  const size = this.addButtonSize === 'sm' ? 'btn-sm'
             : this.addButtonSize === 'lg' ? 'btn-lg'
             : '';
  return `${base} ${this.addButtonClass} ${size}`;
}

onRowClicked(ev: MouseEvent, row: any, idx: number) {
  const t = ev.target as HTMLElement;
  const interactive = t.closest('button, a, input, .st-dropdown');
  if (!interactive) {
    this.rowClick.emit({ row, index: idx });
  }
}

onAddClick() {
  this.add.emit();
}
}
