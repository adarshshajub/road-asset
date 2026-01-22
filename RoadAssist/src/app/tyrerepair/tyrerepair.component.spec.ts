import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TyrerepairComponent } from './tyrerepair.component';

describe('TyrerepairComponent', () => {
  let component: TyrerepairComponent;
  let fixture: ComponentFixture<TyrerepairComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TyrerepairComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TyrerepairComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
