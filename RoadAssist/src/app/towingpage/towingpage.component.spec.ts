import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TowingpageComponent } from './towingpage.component';

describe('TowingpageComponent', () => {
  let component: TowingpageComponent;
  let fixture: ComponentFixture<TowingpageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TowingpageComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TowingpageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
