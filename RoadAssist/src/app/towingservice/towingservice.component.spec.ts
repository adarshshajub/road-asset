import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TowingserviceComponent } from './towingservice.component';

describe('TowingserviceComponent', () => {
  let component: TowingserviceComponent;
  let fixture: ComponentFixture<TowingserviceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TowingserviceComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TowingserviceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
