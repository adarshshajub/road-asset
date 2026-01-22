import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JobsigninComponent } from './jobsignin.component';

describe('JobsigninComponent', () => {
  let component: JobsigninComponent;
  let fixture: ComponentFixture<JobsigninComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ JobsigninComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(JobsigninComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
