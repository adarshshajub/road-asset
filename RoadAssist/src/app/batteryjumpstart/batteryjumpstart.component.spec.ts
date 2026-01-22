import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BatteryjumpstartComponent } from './batteryjumpstart.component';

describe('BatteryjumpstartComponent', () => {
  let component: BatteryjumpstartComponent;
  let fixture: ComponentFixture<BatteryjumpstartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BatteryjumpstartComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BatteryjumpstartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
