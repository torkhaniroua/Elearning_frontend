import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GoPremComponent } from './go-prem.component';

describe('GoPremComponent', () => {
  let component: GoPremComponent;
  let fixture: ComponentFixture<GoPremComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GoPremComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GoPremComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
