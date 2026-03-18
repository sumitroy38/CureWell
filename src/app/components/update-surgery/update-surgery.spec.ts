import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateSurgery } from './update-surgery';

describe('UpdateSurgery', () => {
  let component: UpdateSurgery;
  let fixture: ComponentFixture<UpdateSurgery>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateSurgery],
    }).compileComponents();

    fixture = TestBed.createComponent(UpdateSurgery);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
