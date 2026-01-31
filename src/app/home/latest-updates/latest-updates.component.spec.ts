import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LatestUpdatesComponent } from './latest-updates.component';

describe('LatestUpdatesComponent', () => {
  let component: LatestUpdatesComponent;
  let fixture: ComponentFixture<LatestUpdatesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LatestUpdatesComponent]
    });
    fixture = TestBed.createComponent(LatestUpdatesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
