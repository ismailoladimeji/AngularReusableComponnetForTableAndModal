import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppBsModalDirective } from './app-bs-modal.directive';

@NgModule({
  declarations: [AppBsModalDirective],
  imports: [CommonModule],
  exports: [AppBsModalDirective]
})
export class AppBsModalModule {}
