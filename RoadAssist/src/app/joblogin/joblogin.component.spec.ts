import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JobloginComponent } from './joblogin.component';

describe('JobloginComponent', () => {
  let component: JobloginComponent;
  let fixture: ComponentFixture<JobloginComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ JobloginComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(JobloginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
