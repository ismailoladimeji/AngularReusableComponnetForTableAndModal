import { Component, ViewChild, AfterViewInit, OnInit } from '@angular/core';
import { DialogComponent } from './shared/dialog.component';
import { DialogModalService } from './shared/dialog-modal.service';
import { DialogModel } from './shared/dialog.model';
import { AppModalService } from './modalshared/app-modal.service';
import { TableService } from './tablecomponent/table.service';
import { ActionsConfig, ColumnDef, TableQuery } from './tablehelper/server-table.types';
import { vendorSpecActions, vendorSpecCols,  vendorSpecInitialQuery } from './tablehelper2/vendor-spec.table';
import { Fetcher, PageResult, TableController } from './tablehelper2/table-controller';
import { finalize } from 'rxjs/internal/operators/finalize';
import { vendordepartaction, vendordepartment } from './tableconfiguration/vendortable';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements AfterViewInit, OnInit {
  @ViewChild('dialog', { static: true }) dialogHost!: DialogComponent;


   item: any = { specializationName: '' };
  Selecteditems: any = null;
  addUserOpen = false;          // controls modal visibility


  constructor(private dialogService: DialogModalService, private modal: AppModalService,
    private table: TableService
  ) {}

  ngAfterViewInit(): void {
    this.dialogService.initializeDialog(this.dialogHost);
  }

  ngOnInit(){
     this.onLoad2(null);
      this.onLoad1(null);
   }

    onCreate = () => {
    const setting: DialogModel = new DialogModel();
    setting.hasBackdrop = true;
    setting.height = 'auto';
    setting.width = '60%';
    setting.minWidth = '300px';
    setting.data = {
      title: 'Create Setup',
      yesText: 'Save',
      noText: 'Close',
      isNo: true
    };
    this.dialogService.open(setting);
  };

  // .............................vendor sepcialization table........................
  cols1 = vendordepartment;
  actionsCfg1 = vendordepartaction;
  ctl1!: TableController<any>;

    onAction1(e: { id: string; row: any; index: number }) {
    console.log('Action:', e.id, 'on row', e.index + 1, e.row);

    if (e.id === 'delete') {
      // demo-only local delete
      const id = e.row.id;
      this.ctl1.rows = this.ctl1.rows.filter(r => r.id !== id);
      this.ctl1.total = Math.max(0, this.ctl1.total - 1);
    }

    if (e.id === 'edit') {
      // open dialog
      this.onCreate();
    }

    if (e.id === 'view') {
      // navigate to detail
    }
  }

    onRowClick1(e: { row: any; index: number }) {
    console.log('Row clicked:', e.row);
  }
 vendorSpecDemoFetcher1(): Fetcher<any> {

    // this.api.getVendorSpecializations({ page, pageSize, sortKey, sortDir, search, ...filters })
    //   .pipe(finalize(() => this.loading = false))
    //   .subscribe( (resp : any) => {
    //     this.ctl.total = resp.length;
    //     this.ctl.loading = false;
    //     this.ctl.query = { page: 1, pageSize: 10 };
    //     this.ctl.rows = resp.map((num : any, i : number) => ({
    //       id: num.id,
    //       staffname: num.staffname,
    //       status: num.status,
    //       tenantId: num.tenantId
    //     }));
    //   });

  return async (q): Promise<PageResult<any>> => {
    // simulate latency
    await new Promise(r => setTimeout(r, 400));

    const all = Array.from({ length: 57 }).map((_, i) => ({
      id: i + 1,
      department: ['IT', 'HR', 'Ops', 'Finance'][i % 4],
       unit: ['IT', 'HR', 'Ops', 'Finance'][i % 4],
      status: ['Current', 'Suspended', 'Terminated'][i % 3],
      tenantId: 100 + (i % 5)
    }));

    // search
    let filtered = all;
    if (q.search) {
      const term = String(q.search).toLowerCase();
      filtered = filtered.filter(r =>
        String(r.id).includes(term) ||
        String(r.department).toLowerCase().includes(term) ||
        String(r.status).toLowerCase().includes(term) ||
        String(r.tenantId).includes(term)
      );
    }

    // sort
    if (q.sortKey) {
      const key = q.sortKey as keyof typeof all[number];
      const dir = q.sortDir === 'asc' ? 1 : -1;
      filtered = [...filtered].sort((a, b) => {
        const va = a?.[key] as any; const vb = b?.[key] as any;
        if (va == null && vb == null) return 0;
        if (va == null) return -1 * dir;
        if (vb == null) return  1 * dir;
        if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * dir;
        return String(va).localeCompare(String(vb)) * dir;
      });
    }

    // page
    const start = (q.page - 1) * q.pageSize;
    const items = filtered.slice(start, start + q.pageSize);

    return { items, total: filtered.length };
  }}
  onLoad1(event : any){
    const fetcher = this.vendorSpecDemoFetcher1();

    // Example: override defaults for this screen only
    this.ctl1 = new TableController<any>(fetcher, {
      ...vendorSpecInitialQuery,
      pageSize: 10,
      filters: { tenantOnly: true }
    });

    this.ctl1.refresh();
  }

  onSelectionChange1(ids: Set<any>) {
    console.log('Selected IDs:', Array.from(ids));
  }


  onSave() {
    setTimeout(() => {
      console.log('Saved:', this.item);
      this.dialogService.reValidateState(() => {
        this.dialogService.close();
        this.item = { specializationName: '' };
      });
    }, 800);
  }

  onEditData() {
    setTimeout(() => {
      console.log('Edited:', this.item);
      this.dialogService.reValidateState(() => {
        this.dialogService.close();
        this.Selecteditems = null;
        this.item = { specializationName: '' };
      });
    }, 800);
  }

    openCalendar() { this.modal.open('createCalendar');

     }


  // ............................app dialog table............................................................
    cols2 = vendorSpecCols;
  actionsCfg2 = vendorSpecActions;
  ctl!: TableController<any>;

    onAction2(e: { id: string; row: any; index: number }) {
    console.log('Action:', e.id, 'on row', e.index + 1, e.row);

    if (e.id === 'delete') {
      // demo-only local delete
      const id = e.row.id;
      this.ctl.rows = this.ctl.rows.filter(r => r.id !== id);
      this.ctl.total = Math.max(0, this.ctl.total - 1);
    }

    if (e.id === 'edit') {
      // open dialog
    }

    if (e.id === 'view') {
      // navigate to detail
    }
  }

    onSelectionChange2(ids: Set<any>) {
    console.log('Selected IDs:', Array.from(ids));
  }

  onRowClick2(e: { row: any; index: number }) {
    console.log('Row clicked:', e.row);
  }
 vendorSpecDemoFetcher(): Fetcher<any> {

    // this.api.getVendorSpecializations({ page, pageSize, sortKey, sortDir, search, ...filters })
    //   .pipe(finalize(() => this.loading = false))
    //   .subscribe( (resp : any) => {
    //     this.ctl.total = resp.length;
    //     this.ctl.loading = false;
    //     this.ctl.query = { page: 1, pageSize: 10 };
    //     this.ctl.rows = resp.map((num : any, i : number) => ({
    //       id: num.id,
    //       staffname: num.staffname,
    //       status: num.status,
    //       tenantId: num.tenantId
    //     }));
    //   });

  return async (q): Promise<PageResult<any>> => {
    // simulate latency
    await new Promise(r => setTimeout(r, 400));

    const all = Array.from({ length: 57 }).map((_, i) => ({
      id: i + 1,
      staffname: ['IT', 'HR', 'Ops', 'Finance'][i % 4],
      status: ['Current', 'Suspended', 'Terminated'][i % 3],
      tenantId: 100 + (i % 5)
    }));

    // search
    let filtered = all;
    if (q.search) {
      const term = String(q.search).toLowerCase();
      filtered = filtered.filter(r =>
        String(r.id).includes(term) ||
        String(r.staffname).toLowerCase().includes(term) ||
        String(r.status).toLowerCase().includes(term) ||
        String(r.tenantId).includes(term)
      );
    }

    // sort
    if (q.sortKey) {
      const key = q.sortKey as keyof typeof all[number];
      const dir = q.sortDir === 'asc' ? 1 : -1;
      filtered = [...filtered].sort((a, b) => {
        const va = a?.[key] as any; const vb = b?.[key] as any;
        if (va == null && vb == null) return 0;
        if (va == null) return -1 * dir;
        if (vb == null) return  1 * dir;
        if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * dir;
        return String(va).localeCompare(String(vb)) * dir;
      });
    }

    // page
    const start = (q.page - 1) * q.pageSize;
    const items = filtered.slice(start, start + q.pageSize);

    return { items, total: filtered.length };
  }}
  onLoad2(event : any){
    const fetcher = this.vendorSpecDemoFetcher();

    // Example: override defaults for this screen only
    this.ctl = new TableController<any>(fetcher, {
      ...vendorSpecInitialQuery,
      pageSize: 10,
      filters: { tenantOnly: true }
    });

    this.ctl.refresh();
  }

  onSelectionChange(ids: Set<any>) {
    console.log('Selected IDs:', Array.from(ids));
  }

  onAddFromToolbar() {
  // Reuse your existing onCreate() which opens your <app-dialog>
  this.onCreate();
}

}
