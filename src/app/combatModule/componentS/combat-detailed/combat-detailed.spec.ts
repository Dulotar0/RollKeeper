import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CombatDetailed } from './combat-detailed';

describe('CombatDetailed', () => {
  let component: CombatDetailed;
  let fixture: ComponentFixture<CombatDetailed>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CombatDetailed]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CombatDetailed);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
