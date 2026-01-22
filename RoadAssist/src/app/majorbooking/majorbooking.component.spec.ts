import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MajorbookingComponent } from './majorbooking.component';

describe('MajorbookingComponent', () => {
  let component: MajorbookingComponent;
  let fixture: ComponentFixture<MajorbookingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MajorbookingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MajorbookingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
