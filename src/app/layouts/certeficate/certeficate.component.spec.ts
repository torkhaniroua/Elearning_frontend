import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CerteficateComponent } from './certeficate.component';

describe('CerteficateComponent', () => {
  let component: CerteficateComponent;
  let fixture: ComponentFixture<CerteficateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CerteficateComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CerteficateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
