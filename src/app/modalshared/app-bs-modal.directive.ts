import {
  Directive, Input, OnInit, OnDestroy, ElementRef
} from '@angular/core';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { Subscription } from 'rxjs';
import { AppModalService } from './app-modal.service';

@Directive({
  // must be on the SAME element that also has bsModal
  selector: '[appBsModal][bsModal]',
  exportAs: 'app-bs-modal'
})
export class AppBsModalDirective implements OnInit, OnDestroy {
  @Input('appBsModal') id?: string;

  private subs: Subscription[] = [];

  constructor(
    /** The existing ngx-bootstrap bsModal directive on this element */
    public modal: ModalDirective,
    private registry: AppModalService,
    private el: ElementRef<HTMLElement>
  ) {}

  ngOnInit(): void {
    if (!this.id) this.id = `modal_${Math.random().toString(36).slice(2)}`;
    this.registry._register(this.id!, this);

    // When shown, bump z-index to support stacked/nested modals
    this.subs.push(
      this.modal.onShown.subscribe(() => this.adjustZIndexes())
    );
  }

  ngOnDestroy(): void {
    this.subs.forEach(s => s.unsubscribe());
    if (this.id) this.registry._unregister(this.id, this);
  }

  /** API used by the service */
  show() { this.modal.show(); }
  hide() { this.modal.hide(); }

  /** Ensure top-most modal sits above previous ones (and its backdrop too) */
  private adjustZIndexes(): void {
    const base = 1050;
    const openCount = document.querySelectorAll('.modal.fade.show').length;
    const z = base + openCount * 2;

    // modal container z-index
    const host = this.el.nativeElement;
    host.style.zIndex = String(z);

    // last backdrop z-index (just behind the modal)
    const backs = document.querySelectorAll('.modal-backdrop.fade.show');
    const last = backs[backs.length - 1] as HTMLElement | null;
    if (last) last.style.zIndex = String(z - 1);
  }
}
