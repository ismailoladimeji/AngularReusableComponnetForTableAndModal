import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreatecalenderComponent } from './createcalender.component';

describe('CreatecalenderComponent', () => {
  let component: CreatecalenderComponent;
  let fixture: ComponentFixture<CreatecalenderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CreatecalenderComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreatecalenderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
