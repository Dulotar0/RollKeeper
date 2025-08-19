import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TxtDetailed } from './txt-detailed';

describe('TxtDetailed', () => {
  let component: TxtDetailed;
  let fixture: ComponentFixture<TxtDetailed>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TxtDetailed]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TxtDetailed);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
