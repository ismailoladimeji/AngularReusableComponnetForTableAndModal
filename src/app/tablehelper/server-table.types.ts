// src/app/shared/server-table/server-table.types.ts
export interface ColumnDef {
  /** object key to read from each row (e.g. 'name') */
  key: string;
  /** header text shown in the table head */
  header: string;
  /** allow click-to-sort on this column */
  sortable?: boolean;
  /** optional fixed width, e.g. '160px' or '20%' */
  width?: string;
  /** text align per column: left|center|right */
  align?: 'left' | 'center' | 'right';
  /** display style for this column */
  display?: 'text' | 'badge';
  /** badge class mapping: raw value -> CSS class (e.g. 'Active':'badge bg-success') */
  badgeClassMap?: Record<string, string>;
  /** optional custom formatter: raw -> rendered string */
  formatter?: (value: any, row: any) => string;
}

export interface ActionItem {
  id: string;                // e.g. 'edit', 'delete', 'view'
  label: string;             // visible text (used in dropdown)
  iconClass?: string;        // e.g. 'bi bi-pencil'
  buttonClass?: string;      // e.g. 'btn btn-sm btn-outline-primary'
  confirm?: string;          // show confirm('...') before emitting
  showIf?: (row: any) => boolean; // conditional visibility per row
}

export interface ActionsConfig {
  /** show actions column at all */
  show?: boolean; // default false
  /** header label for actions column */
  header?: string; // default 'Actions'
  /** render options: inline icons or dropdown menu */
  mode?: 'icons' | 'dropdown'; // default 'icons'
  /** items available on each row */
  items?: ActionItem[]; // default []
  /** for dropdown mode: button class */
  dropdownButtonClass?: string; // e.g. 'btn btn-sm btn-outline-secondary'
  /** for dropdown mode: button label */
  dropdownLabel?: string; // default 'Actions'
  /** width for the actions column */
  width?: string; // e.g. '1%'
}

export interface TableQuery {
  page: number;              // 1-based
  pageSize: number;
  sortKey?: string | null;
  sortDir?: 'asc' | 'desc' | null;
  search?: string | null;    // free-text search
  filters?: Record<string, any>; // anything else you want to pass to backend
}

export interface LayoutConfig {
  width?: string;
  minWidth?: string;
  align?: 'left' | 'center' | 'right';
  margin?: string;
  padding?: string;
  wrapperClass?: string;
}
