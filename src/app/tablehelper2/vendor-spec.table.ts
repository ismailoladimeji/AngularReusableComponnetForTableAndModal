import { ActionsConfig, ColumnDef, TableQuery } from "../tablehelper/server-table.types";
import { Fetcher, PageResult } from "./table-controller";

/** Columns you can import anywhere */
export const vendorSpecCols: ColumnDef[] = [
  { header: 'ID', key: 'id', sortable: true, width: '80px', align: 'right' },
  { header: 'Staff Name', key: 'staffname', sortable: true },
  {
    header: 'Status',
    key: 'status',
    sortable: true,
    display: 'badge',
    badgeClassMap: {
      Current: 'badge bg-success',
      Suspended: 'badge bg-danger',
      Teminated: 'badge bg-warning text-dark'
    }
  },
  {
    header: 'Tenant',
    key: 'tenantId',
    sortable: true,
    align: 'right',
    formatter: (v: any) => v ?? ''
  }
];

/** Actions you can import anywhere */
export const vendorSpecActions: ActionsConfig = {
  show: true,
  header: 'Actions',
  mode: 'dropdown', // or 'icons'
  width: '1%',
  items: [
    { id: 'edit',   label: 'Edit',   iconClass: 'bi bi-pencil', buttonClass: 'btn btn-sm btn-outline-primary me-1' },
    { id: 'delete', label: 'Delete', iconClass: 'bi bi-trash',  buttonClass: 'btn btn-sm btn-outline-danger' },
    {
      id: 'view',
      label: 'View',
      iconClass: 'bi bi-eye',
      buttonClass: 'btn btn-sm btn-outline-secondary',
      showIf: (r: any) => !!r?.id
    }
  ],
  dropdownButtonClass: 'btn btn-primary text-white btn-sm btn-outline-secondary',
  dropdownLabel: 'Actions'
};

/** Default query for this table (override per component if needed) */
export const vendorSpecInitialQuery: TableQuery = {
  page: 1,
  pageSize: 5,
  sortKey: 'id',
  sortDir: 'asc',
  search: null,
  filters: {}
};

/**
 * Demo fetcher (client-side mock). Replace with real API call.
 * Keep this around for Storybook or local dev; swap in a real fetcher per feature component.
 */

