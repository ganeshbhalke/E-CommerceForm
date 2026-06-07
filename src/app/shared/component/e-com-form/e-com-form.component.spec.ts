import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EComFormComponent } from './e-com-form.component';

describe('EComFormComponent', () => {
  let component: EComFormComponent;
  let fixture: ComponentFixture<EComFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EComFormComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EComFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
