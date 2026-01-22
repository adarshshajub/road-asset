import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OnspotComponent } from './onspot.component';

describe('OnspotComponent', () => {
  let component: OnspotComponent;
  let fixture: ComponentFixture<OnspotComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OnspotComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OnspotComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
