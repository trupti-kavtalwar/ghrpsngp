import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdmissionOverviewComponent } from './admission-overview.component';

describe('AdmissionOverviewComponent', () => {
  let component: AdmissionOverviewComponent;
  let fixture: ComponentFixture<AdmissionOverviewComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AdmissionOverviewComponent]
    });
    fixture = TestBed.createComponent(AdmissionOverviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
