import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FivePillarsComponent } from './five-pillars.component';

describe('FivePillarsComponent', () => {
  let component: FivePillarsComponent;
  let fixture: ComponentFixture<FivePillarsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FivePillarsComponent]
    });
    fixture = TestBed.createComponent(FivePillarsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
