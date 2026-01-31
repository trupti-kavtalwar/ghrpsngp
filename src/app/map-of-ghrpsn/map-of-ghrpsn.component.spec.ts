import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MapOfGhrpsnComponent } from './map-of-ghrpsn.component';

describe('MapOfGhrpsnComponent', () => {
  let component: MapOfGhrpsnComponent;
  let fixture: ComponentFixture<MapOfGhrpsnComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MapOfGhrpsnComponent]
    });
    fixture = TestBed.createComponent(MapOfGhrpsnComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
