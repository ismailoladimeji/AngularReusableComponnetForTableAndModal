import { Injectable } from '@angular/core';
import { AppBsModalDirective } from './app-bs-modal.directive';

@Injectable({ providedIn: 'root' })
export class AppModalService {
  private modals = new Map<string, AppBsModalDirective>();
  private order: string[] = []; // last = top-most

  _register(id: string, modal: AppBsModalDirective) {
    this.modals.set(id, modal);
  }
  _unregister(id: string, modal: AppBsModalDirective) {
    if (this.modals.get(id) === modal) this.modals.delete(id);
    this.order = this.order.filter(x => x !== id);
  }

  async open(id: string): Promise<boolean> {
    const m = this.modals.get(id);
    if (!m) return false;
    m.show();
    // keep stack order (move to top)
    this.order = this.order.filter(x => x !== id).concat(id);
    return true;
  }

  close(id?: string) {
    const target = id ?? this.order[this.order.length - 1];
    if (!target) return;
    this.modals.get(target)?.hide();
    this.order = this.order.filter(x => x !== target);
  }

  isOpen(id: string) { return this.order.includes(id); }
  async toggle(id: string) { this.isOpen(id) ? this.close(id) : this.open(id); }
}
