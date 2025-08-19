import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignDetailed } from './campaign-detailed';

describe('CampaignDetailed', () => {
  let component: CampaignDetailed;
  let fixture: ComponentFixture<CampaignDetailed>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CampaignDetailed]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignDetailed);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
