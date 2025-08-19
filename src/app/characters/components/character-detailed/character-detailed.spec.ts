import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CharacterDetailed } from './character-detailed';

describe('CharacterDetailed', () => {
  let component: CharacterDetailed;
  let fixture: ComponentFixture<CharacterDetailed>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CharacterDetailed]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CharacterDetailed);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
