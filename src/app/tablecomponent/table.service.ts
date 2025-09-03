import { Injectable } from '@angular/core';
import { TableConfig, TableState, TableCell } from './table.types';
import { TableOutletComponent } from './table-outlet.component';

@Injectable({ providedIn: 'root' })
export class TableService {
  private hosts = new Map<string, TableOutletComponent>();
  private pendingState = new Map<string, TableState>(); // render called before outlet appears

  _registerHost(id: string, outlet: TableOutletComponent) {
    this.hosts.set(id, outlet);
    const pending = this.pendingState.get(id);
    if (pending) {
      outlet._setState(pending);
      this.pendingState.delete(id);
    }
  }

  _unregisterHost(id: string, outlet: TableOutletComponent) {
    if (this.hosts.get(id) === outlet) this.hosts.delete(id);
  }

  render(args: { hostId: string } & TableConfig) {
    const host = this.hosts.get(args.hostId);
    const state = this.normalize(args);
    if (!host) {
      this.pendingState.set(args.hostId, state);
      return;
    }
    host._setState(state);
  }

  setRows(hostId: string, rows: TableCell[][]) {
    const host = this.hosts.get(hostId);
    if (!host) {
      const pending = this.pendingState.get(hostId);
      if (pending) this.pendingState.set(hostId, { ...pending, rows });
      return;
    }
    host._updateRows(rows);
  }

  clear(hostId: string) {
    const host = this.hosts.get(hostId);
    if (!host) { this.pendingState.delete(hostId); return; }
    host._clear();
  }

  // -------- helpers --------
  private normalize(cfg: TableConfig): TableState {
    const title = cfg.title ?? '';
    let columns: string[] = [];
    let rows: TableCell[][] = [];

    if (cfg.rows && cfg.rows.length) {
      rows = cfg.rows;
      columns = (cfg.columns && cfg.columns.length)
        ? cfg.columns
        : Array.from({ length: Math.max(...rows.map(r => r.length), 0) }, (_, i) => `Col ${i + 1}`);
    } else {
      const colCount = cfg.colCount ?? (cfg.columns?.length ?? 3);
      columns = cfg.columns?.length ? cfg.columns : Array.from({ length: colCount }, (_, i) => `Col ${i + 1}`);
      const rowCount = cfg.rowCount ?? 5;
      rows = Array.from({ length: rowCount }, () => Array.from({ length: columns.length }, () => ''));
    }

    return {
      title,
      columns,
      rows,
      striped: cfg.striped ?? true,
      hover: cfg.hover ?? true,
      bordered: cfg.bordered ?? true,
      small: cfg.small ?? false,
      responsive: cfg.responsive ?? true,
      tableClass: cfg.tableClass ?? '',
      width: cfg.width,
      minWidth: cfg.minWidth,
      align: cfg.align ?? 'left',
      margin: cfg.margin,
      padding: cfg.padding,
      wrapperClass: cfg.wrapperClass
    };
  }
}
