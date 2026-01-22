import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KeyunlockingComponent } from './keyunlocking.component';

describe('KeyunlockingComponent', () => {
  let component: KeyunlockingComponent;
  let fixture: ComponentFixture<KeyunlockingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ KeyunlockingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(KeyunlockingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
