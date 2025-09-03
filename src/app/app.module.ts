import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormsModule } from '@angular/forms';
import { DialogComponent } from './shared/dialog.component';
import { BsModalService, ModalModule, ModalOptions } from 'ngx-bootstrap/modal';
import { AppBsModalModule } from './modalshared/app-bs-modal.module';
import { CreatecalenderComponent } from './pages/createcalender/createcalender.component';
import { TableOutletComponent } from './tablecomponent/table-outlet.component';
import { ServerTableComponent } from './tablehelper/server-table.component';

@NgModule({
  declarations: [
    AppComponent,
    DialogComponent,
    CreatecalenderComponent,
    TableOutletComponent,
    ServerTableComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ModalModule,
    AppBsModalModule
  ],
  providers: [BsModalService,
  { provide: ModalOptions, useValue: {} }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
