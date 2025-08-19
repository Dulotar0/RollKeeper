import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TxtList } from './txt-list';

describe('TxtList', () => {
  let component: TxtList;
  let fixture: ComponentFixture<TxtList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TxtList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TxtList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
