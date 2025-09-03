// any.component.ts
import { Component } from '@angular/core';
import { AppModalService } from '../../modalshared/app-modal.service';

@Component({
  selector: 'app-createcalender',
  templateUrl: './createcalender.component.html',
  styleUrl: './createcalender.component.scss'
})
export class CreatecalenderComponent {
  student1 = { name: '' };
  calendar1 = { title: '' };

  constructor(private modal: AppModalService) {}

  openStudent()   { this.modal.open('createStudent'); }
  openCalendar()  { this.modal.open('createCalendar'); }
  close(id?: string) { this.modal.close(id); }

  saveStudent() {
    // simulate async
    setTimeout(() => {
      this.modal.close('createStudent');
      this.student1 = { name: '' };
    }, 500);
  }
  saveCalendar() {
    setTimeout(() => {
      this.modal.close('createCalendar');
      this.calendar1 = { title: '' };
    }, 400);
  }
}
