import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MajorservicepageComponent } from './majorservicepage.component';

describe('MajorservicepageComponent', () => {
  let component: MajorservicepageComponent;
  let fixture: ComponentFixture<MajorservicepageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MajorservicepageComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MajorservicepageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
