import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignCharacters } from './campaign-characters';

describe('CampaignCharacters', () => {
  let component: CampaignCharacters;
  let fixture: ComponentFixture<CampaignCharacters>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CampaignCharacters]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignCharacters);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
