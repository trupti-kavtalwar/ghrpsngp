import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OpenHouseComponent } from './open-house.component';

describe('OpenHouseComponent', () => {
  let component: OpenHouseComponent;
  let fixture: ComponentFixture<OpenHouseComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [OpenHouseComponent]
    });
    fixture = TestBed.createComponent(OpenHouseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
