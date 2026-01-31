import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EntranceRequirementsComponent } from './entrance-requirements.component';

describe('EntranceRequirementsComponent', () => {
  let component: EntranceRequirementsComponent;
  let fixture: ComponentFixture<EntranceRequirementsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EntranceRequirementsComponent]
    });
    fixture = TestBed.createComponent(EntranceRequirementsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
