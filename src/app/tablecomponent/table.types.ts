export type TableCell = string | number | boolean | null | undefined;

export interface TableConfig {
  // Title above the table
  title?: string;

  // Provide data one of two ways
  columns?: string[];       // e.g. ['Name', 'Age', 'Status']
  rows?: TableCell[][];     // e.g. [['Ada', 20, 'Active'], ['Bob', 22, 'Inactive']]

  // Or auto-generate an empty grid
  rowCount?: number;        // used only if 'rows' not provided (default 5)
  colCount?: number;        // used only if 'rows' not provided (default = columns?.length || 3)

  // Bootstrap table appearance
  striped?: boolean;        // default true
  hover?: boolean;          // default true
  bordered?: boolean;       // default true
  small?: boolean;          // default false
  responsive?: boolean;     // default true
  tableClass?: string;      // extra classes, e.g. 'table-dark'

  // Sizing
  width?: string;           // e.g. '50%', '900px'
  minWidth?: string;

  // NEW: layout around the table container
  align?: 'left' | 'center' | 'right'; // default 'left'
  margin?: string;                     // CSS shorthand, e.g. '16px auto'
  padding?: string;                    // e.g. '8px 12px'
  wrapperClass?: string;               // extra classes on the container
}

export interface TableState {
  title: string;
  columns: string[];
  rows: TableCell[][];

  striped: boolean;
  hover: boolean;
  bordered: boolean;
  small: boolean;
  responsive: boolean;
  tableClass: string;

  width?: string;
  minWidth?: string;

  // layout
  align: 'left' | 'center' | 'right';
  margin?: string;
  padding?: string;
  wrapperClass?: string;
}
