import { Injectable } from '@angular/core';
import { DialogModel } from './dialog.model';
import { DialogComponent } from './dialog.component';

export interface DialogCallbacks {
  onSave?: () => void;
  onLoaded?: () => void;
  onClose?: () => void;
}

@Injectable({ providedIn: 'root' })
export class DialogModalService {
  private _host?: DialogComponent;
  private _callbacks: DialogCallbacks = {};

  registerHost(host: DialogComponent) { this._host = host; }
  initializeDialog(host: DialogComponent) { this.registerHost(host); }

  open(config: DialogModel, callbacks?: DialogCallbacks): Promise<boolean> {
    if (!this._host) return Promise.resolve(false);
    try {
      this._callbacks = callbacks ?? {};
      this._host.showModal(config);
      return Promise.resolve(true);
    } catch {
      return Promise.resolve(false);
    }
  }

  close() {
    const host = this._host;
    if (!host) return;
    host.close();
    this._callbacks.onClose?.();
  }

  _notifyLoadedFromHost()  { this._callbacks.onLoaded?.(); }
  _notifySaveFromHost()    { this._callbacks.onSave?.(); }

  reValidateState(validate?: () => void) {
    const host = this._host;
    if (!host) return;
    setTimeout(() => {
      host.isLoading = false;
      validate?.();
    }, 500);
  }
}
