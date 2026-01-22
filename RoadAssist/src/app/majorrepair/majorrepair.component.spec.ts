import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MajorrepairComponent } from './majorrepair.component';

describe('MajorrepairComponent', () => {
  let component: MajorrepairComponent;
  let fixture: ComponentFixture<MajorrepairComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MajorrepairComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MajorrepairComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
