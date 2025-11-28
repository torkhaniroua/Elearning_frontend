import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuizCheckerComponent } from './quiz-checker.component';

describe('QuizCheckerComponent', () => {
  let component: QuizCheckerComponent;
  let fixture: ComponentFixture<QuizCheckerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuizCheckerComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuizCheckerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
