import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoadsidepageComponent } from './roadsidepage.component';

describe('RoadsidepageComponent', () => {
  let component: RoadsidepageComponent;
  let fixture: ComponentFixture<RoadsidepageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RoadsidepageComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RoadsidepageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
