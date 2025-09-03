import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { TableService } from './table.service';
import { TableState, TableCell } from './table.types';

@Component({
  selector: 'app-table-outlet',
  templateUrl: './table-outlet.component.html',
  styleUrls: ['./table-outlet.component.css']
})
export class TableOutletComponent implements OnInit, OnDestroy {
  @Input({ required: true }) outletId!: string;
  state: TableState | null = null;

  constructor(private svc: TableService) {}

  ngOnInit(): void { this.svc._registerHost(this.outletId, this); }
  ngOnDestroy(): void { this.svc._unregisterHost(this.outletId, this); }

  // called by service
  _setState(next: TableState) { this.state = next; }
  _updateRows(rows: TableCell[][]) { if (this.state) this.state = { ...this.state, rows }; }
  _clear() { this.state = null; }

  // compute container styles from state
  containerStyle(vm: TableState) {
    const s: any = {};
    if (vm.width) s.width = vm.width;
    if (vm.minWidth) s.minWidth = vm.minWidth;
    if (vm.padding) s.padding = vm.padding;

    if (vm.margin) {
      s.margin = vm.margin; // explicit margin wins
    } else {
      if (vm.align === 'center') { s.marginLeft = 'auto'; s.marginRight = 'auto'; }
      else if (vm.align === 'right') { s.marginLeft = 'auto'; s.marginRight = '0'; }
      // 'left' => default
    }
    return s;
  }
}
