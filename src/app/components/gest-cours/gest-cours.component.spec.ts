import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestCoursComponent } from './gest-cours.component';

describe('GestCoursComponent', () => {
  let component: GestCoursComponent;
  let fixture: ComponentFixture<GestCoursComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GestCoursComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GestCoursComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
