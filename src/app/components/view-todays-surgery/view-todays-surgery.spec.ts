import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewTodaysSurgery } from './view-todays-surgery';

describe('ViewTodaysSurgery', () => {
  let component: ViewTodaysSurgery;
  let fixture: ComponentFixture<ViewTodaysSurgery>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewTodaysSurgery],
    }).compileComponents();

    fixture = TestBed.createComponent(ViewTodaysSurgery);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
