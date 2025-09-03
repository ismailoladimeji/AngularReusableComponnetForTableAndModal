import {
  Component, Input, Output, EventEmitter, ChangeDetectorRef
} from '@angular/core';
import { DialogModalService } from './dialog-modal.service';
import { DialogModel, DataModel } from './dialog.model';

@Component({
  selector: 'app-dialog',
  templateUrl: './dialog.component.html',
  styleUrls: ['./dialog.component.css']
})
export class DialogComponent {
  // ⬇️ removed: dialogContent, container ViewChild
  @Input() disableButton = false;
  @Input() ngClass: string = '';
  @Output() onSaveClick = new EventEmitter<any>();
  @Output() onLoaded = new EventEmitter<any>();

  visible = false;

  title = '';
  isNo = true;
  yesText = 'Save';
  noText = 'Close';
  fullData: DialogModel = new DialogModel();
  data?: DataModel;
  isLoading = false;

  style: any = { width: 'auto', height: 'auto', minWidth: undefined };

  constructor(
    private dialogService: DialogModalService,
    private cdr: ChangeDetectorRef
  ) {}

  showModal(config: DialogModel) {
    this.fullData = config ?? new DialogModel();
    this.data = this.fullData?.data;

    this.title   = this.data?.title   ?? '';
    this.isNo    = this.data?.isNo    ?? true;
    this.yesText = this.data?.yesText ?? 'Save';
    this.noText  = this.data?.noText  ?? 'Close';

    this.style = {
      width:    this.fullData.width    ?? 'auto',
      height:   this.fullData.height   ?? 'auto',
      minWidth: this.fullData.minWidth ?? undefined
    };

    this.visible = true;                // ⬅️ show the dialog
    this.onLoaded.emit();
    this.cdr.detectChanges();
  }

  close() { this.visible = false; }

  onSave() {
    this.isLoading = true;
    this.onSaveClick.emit();
    this.dialogService._notifySaveFromHost();
  }
}
