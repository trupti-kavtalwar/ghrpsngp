import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdmissionSidetabComponent } from './admission-sidetab.component';

describe('AdmissionSidetabComponent', () => {
  let component: AdmissionSidetabComponent;
  let fixture: ComponentFixture<AdmissionSidetabComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AdmissionSidetabComponent]
    });
    fixture = TestBed.createComponent(AdmissionSidetabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
