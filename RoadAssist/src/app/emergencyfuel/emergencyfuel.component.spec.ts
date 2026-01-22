import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmergencyfuelComponent } from './emergencyfuel.component';

describe('EmergencyfuelComponent', () => {
  let component: EmergencyfuelComponent;
  let fixture: ComponentFixture<EmergencyfuelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EmergencyfuelComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EmergencyfuelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
