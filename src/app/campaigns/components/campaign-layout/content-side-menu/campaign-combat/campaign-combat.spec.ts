import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignCombat } from './campaign-combat';

describe('CampaignCombat', () => {
  let component: CampaignCombat;
  let fixture: ComponentFixture<CampaignCombat>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CampaignCombat]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignCombat);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
